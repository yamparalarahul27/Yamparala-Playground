import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, KeyboardEvent, MouseEvent, PointerEvent } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './DogFollower.module.css';
import { useDogState } from './useDogState';
import { IDLE_ANIMATIONS, SPRITE_CONFIG } from './config';
import { AnimationState, CareAction, CareTarget, Position, Velocity } from './types';
import { MELLO_ORIGIN } from "@/lib/mello-assets";

const CARE_ITEMS = [
  {
    action: 'play',
    label: 'Turn Mello’s ball on',
    shortLabel: 'Ball',
    image: `${MELLO_ORIGIN}/sprites/mello-fetch-ball-final.webp`,
    imageSize: 28,
  },
  {
    action: 'feed',
    label: 'Give Mello food',
    shortLabel: 'Food',
    image: `${MELLO_ORIGIN}/sprites/mello-food-bowl-final.webp`,
    imageSize: 30,
  },
  {
    action: 'home',
    label: 'Send Mello home',
    shortLabel: 'Home',
    image: `${MELLO_ORIGIN}/sprites/mello-doghouse.webp`,
    imageSize: 82,
  },
] as const;

const HOME_TARGET_OFFSET: Position = { x: 12, y: 34 };

const FOOD_OPTIONS = [
  { id: 'kibble', label: 'Kibble', image: `${MELLO_ORIGIN}/sprites/mello-food-bowl-final.webp` },
  { id: 'biscuit', label: 'Biscuit', image: `${MELLO_ORIGIN}/sprites/mello-food-biscuit.webp` },
  { id: 'chew', label: 'Chew', image: `${MELLO_ORIGIN}/sprites/mello-food-chew.webp` },
  {
    id: 'paw-treat',
    label: 'Paw treat',
    image: `${MELLO_ORIGIN}/sprites/mello-food-paw-biscuit.webp`,
  },
] as const;

type FoodOption = (typeof FOOD_OPTIONS)[number];

/**
 * `teaser` is the landing: Mello stays asleep in his kennel and the kennel is a
 * link to /mello. `play` is /mello itself: he is already out, his things are
 * already out, and everything is live.
 *
 * The split exists because the landing was carrying a five-control toy dock in
 * front of the page's actual content — the first tab stops on the site were the
 * ball and the food bowl. One link is the whole of Mello's footprint there now.
 */
export type DogMode = 'teaser' | 'play';

/**
 * Where the dock sits. `corner` is the default and the only thing any page had
 * before /mello; `centre` is that page's own arrangement, kept as a modifier so
 * the corner stays what a dock does unless a page asks otherwise.
 */
export type DockPlacement = 'corner' | 'centre';

interface DogFollowerProps {
  mode?: DogMode;
  dockPlacement?: DockPlacement;
}

const MELLO_HREF = '/mello';
const TEASER_TOOLTIP = 'Click on me to play';

const THROW_SAMPLE_WINDOW = 120;
const THROW_GAIN = 1.12;

interface DragSample extends Position {
  time: number;
}

function getScaledSpriteSize(): { width: number; height: number } {
  const { frameWidth, frameHeight, renderedWidth, renderedHeight, gutter, animations } =
    SPRITE_CONFIG;
  const scaleX = renderedWidth / frameWidth;
  const scaleY = renderedHeight / frameHeight;

  // Find max frames for sheet width, count rows for height
  const maxFrames = Math.max(...Object.values(animations).map((a) => a.frames));
  const numRows = Math.max(...Object.values(animations).map((a) => a.row)) + 1;

  // Account for gutters: total = frames * frameSize + (frames - 1) * gutter
  const totalWidth = maxFrames * frameWidth + (maxFrames - 1) * gutter;
  const totalHeight = numRows * frameHeight + (numRows - 1) * gutter;

  return {
    width: totalWidth * scaleX,
    height: totalHeight * scaleY,
  };
}

function generateAnimationStyle(animation: AnimationState): CSSProperties {
  const config = SPRITE_CONFIG.animations[animation];
  const { frameHeight, renderedWidth, renderedHeight, gutter } = SPRITE_CONFIG;
  const scaleY = renderedHeight / frameHeight;
  // Account for gutter between rows: row N starts at N * (frameHeight + gutter)
  const yOffset = config.row * (frameHeight + gutter);
  const scaledYOffset = yOffset * scaleY;
  const spriteSize = getScaledSpriteSize();

  // Determine iteration count
  let iterationCount: string | number = 'infinite';
  if (!config.loop) {
    iterationCount = config.loopCount ?? 1;
  }

  const keyframeName = `sprite-${animation}`;

  return {
    width: renderedWidth,
    height: renderedHeight,
    backgroundImage: `url(${SPRITE_CONFIG.spriteSheet})`,
    backgroundSize: `${spriteSize.width}px ${spriteSize.height}px`,
    backgroundPosition: `0 -${scaledYOffset}px`,
    animation: `${keyframeName} ${config.duration}s steps(${config.frames}) ${iterationCount}`,
  };
}

const SPRITE_KEYFRAME_STYLES = (() => {
  const { frameWidth, frameHeight, renderedWidth, renderedHeight, gutter, animations } =
    SPRITE_CONFIG;
  const scaleX = renderedWidth / frameWidth;
  const scaleY = renderedHeight / frameHeight;

  return Object.entries(animations)
    .map(([name, config]) => {
      const stepSize = frameWidth + gutter;
      const totalWidth = stepSize * config.frames;
      const scaledTotalWidth = totalWidth * scaleX;
      const yOffset = config.row * (frameHeight + gutter);
      const scaledYOffset = yOffset * scaleY;

      return `
        @keyframes sprite-${name} {
          from { background-position: 0 -${scaledYOffset}px; }
          to { background-position: -${scaledTotalWidth}px -${scaledYOffset}px; }
        }
      `;
    })
    .join('\n');
})();

/**
 * The landing's entire Mello. He sits in his corner, cycles his idle poses and
 * goes nowhere: no cursor to chase, no kennel, no ball, no bowl, no credit
 * avatar. All of that — and the Mello who follows your cursor — lives on
 * /mello, one click away through this sprite.
 *
 * Identical at every width, because there is nothing here that needs a cursor
 * to make sense. That is what let the old mobile-only variant go.
 */
function TeaserDog() {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [idleAnimation, setIdleAnimation] = useState<AnimationState>('sitting');
  const lastIdleRef = useRef<AnimationState | null>('sitting');

  const pickNextIdle = useCallback((): AnimationState => {
    const available = IDLE_ANIMATIONS.filter((a) => a !== lastIdleRef.current);
    const next = available[Math.floor(Math.random() * available.length)] ?? IDLE_ANIMATIONS[0];
    lastIdleRef.current = next;
    return next;
  }, []);

  // Advance the loop on a timer keyed to each animation's total run time. We
  // can't rely on the CSS `animationend` event: iOS Safari fires it unreliably
  // for these sprite-sheet step animations, which froze Mello on his first pose.
  useEffect(() => {
    if (reducedMotion) return;
    const config = SPRITE_CONFIG.animations[idleAnimation];
    const iterations = config.loop ? 1 : config.loopCount ?? 1;
    const totalMs = config.duration * iterations * 1000;
    const timer = window.setTimeout(() => setIdleAnimation(pickNextIdle()), totalMs);
    return () => window.clearTimeout(timer);
  }, [idleAnimation, reducedMotion, pickNextIdle]);

  /* Reduced motion parks him on one pose rather than removing him, which is
     what the old variant did. He is the only way through to /mello from here,
     so taking him off the page would take the door with him. */
  const spriteStyle: CSSProperties = reducedMotion
    ? { ...generateAnimationStyle('sitting'), animation: 'none' }
    : generateAnimationStyle(idleAnimation);

  return (
    <>
      <style>{SPRITE_KEYFRAME_STYLES}</style>
      {/* The sprite itself is `pointer-events: none`, so the link is the hit
          area and carries the tooltip. No `.left` flip: he rests bottom-left
          and the unflipped sprite already faces right, into the page. */}
      <Link
        href={MELLO_HREF}
        className={styles.teaserDog}
        data-tooltip={TEASER_TOOLTIP}
        aria-label="Play with Mello"
      >
        <span className={styles.teaserSprite} style={spriteStyle} aria-hidden="true" />
      </Link>
    </>
  );
}

export function DogFollower({ mode = 'play', dockPlacement = 'corner' }: DogFollowerProps) {
  return mode === 'teaser' ? <TeaserDog /> : <InteractiveDogFollower dockPlacement={dockPlacement} />;
}

function InteractiveDogFollower({ dockPlacement }: { dockPlacement: DockPlacement }) {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const {
    position,
    animation,
    direction,
    isVisible,
    careAction,
    carePhase,
    careStatus,
    foodPosition,
    ballPosition,
    ballPhase,
    isHomeSleeping,
    toggleBallMode,
    beginBallDrag,
    moveBall,
    throwBall,
    startCareAction,
    wakeMello,
    onAnimationEnd,
  } = useDogState({ startAwake: true, reducedMotion });
  const dragSamplesRef = useRef<DragSample[]>([]);
  const feedButtonRef = useRef<HTMLButtonElement>(null);
  const careDockRef = useRef<HTMLDivElement>(null);
  const creditDetailsRef = useRef<HTMLDetailsElement>(null);
  const [isFoodMenuOpen, setIsFoodMenuOpen] = useState(false);
  // Ball + Food start stowed inside the doghouse; waking Mello out of the
  // house slides them out (see .toySlot in the module CSS), sending him home
  // stows them again. He arrives on /mello already out, so they arrive out too.
  const [toysOut, setToysOut] = useState(true);
  const [activeFood, setActiveFood] = useState<FoodOption>(FOOD_OPTIONS[0]);

  useEffect(() => {
    if (!isFoodMenuOpen) return;

    const handlePointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && !careDockRef.current?.contains(target)) {
        setIsFoodMenuOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [isFoodMenuOpen]);

  useEffect(() => {
    const closeCredit = () => creditDetailsRef.current?.removeAttribute('open');
    const handlePointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && !creditDetailsRef.current?.contains(target)) {
        closeCredit();
      }
    };
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') closeCredit();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  /* Reduced motion parks him rather than removing him. Bailing out here was
     survivable while Mello was an ornament on a page full of writing; on
     /mello, whose copy is deliberately gone, it left an empty page. What the
     setting is asking to stop is the ambient part — the idle cycle and the
     chase, both off — not the ball and the bowl, which only move when someone
     decides they should. */
  const animationStyle: CSSProperties = reducedMotion
    ? { ...generateAnimationStyle('sitting'), animation: 'none' }
    : generateAnimationStyle(animation);
  const positionStyle: CSSProperties = { left: position.x, top: position.y };
  const isEnteringHome = careAction === 'home' && carePhase === 'reacting';
  const dogSprite = (
    <div
      className={`${styles.dog} ${direction === 'left' ? styles.left : ''}`}
      style={{ ...animationStyle, ...positionStyle }}
      data-home-sleeping={isEnteringHome ? 'true' : 'false'}
      onAnimationEnd={onAnimationEnd}
      aria-hidden="true"
    />
  );

  const handleCareAction = (
    action: CareAction,
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    event.stopPropagation();

    creditDetailsRef.current?.removeAttribute('open');
    if (isHomeSleeping && action !== 'home') {
      setIsFoodMenuOpen(false);
      return;
    }

    if (action === 'feed') {
      setIsFoodMenuOpen((current) => !current);
      return;
    }

    setIsFoodMenuOpen(false);
    if (action === 'play') {
      const rect = event.currentTarget.getBoundingClientRect();
      toggleBallMode({ x: rect.left + rect.width / 2, y: rect.top - 20 });
      return;
    }

    if (action === 'home' && isHomeSleeping) {
      const rect = event.currentTarget.getBoundingClientRect();
      wakeMello({
        x: rect.left + HOME_TARGET_OFFSET.x,
        y: rect.top + HOME_TARGET_OFFSET.y,
      });
      // Mello's up — his ball and food slide out of the house after him.
      setToysOut(true);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const target: CareTarget = {
      action,
      position: {
        x: rect.left + HOME_TARGET_OFFSET.x,
        y: rect.top + HOME_TARGET_OFFSET.y,
      },
    };
    // Heading home for a nap: the toys get put away too.
    if (action === 'home') setToysOut(false);
    startCareAction(target);
  };

  const handleFoodSelection = (
    food: FoodOption,
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    event.stopPropagation();
    const rect = feedButtonRef.current?.getBoundingClientRect();
    if (!rect) return;

    const foodPosition = { x: rect.left + rect.width / 2, y: rect.top - 18 };
    setActiveFood(food);
    setIsFoodMenuOpen(false);
    creditDetailsRef.current?.removeAttribute('open');
    startCareAction({
      action: 'feed',
      foodPosition,
      position: { x: foodPosition.x - 48, y: foodPosition.y - 35 },
    });
  };

  const handleBallPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (ballPhase !== 'ready' && ballPhase !== 'caught') return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    const position = { x: event.clientX, y: event.clientY };
    dragSamplesRef.current = [{ ...position, time: event.timeStamp }];
    beginBallDrag(position);
  };

  const handleBallPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (dragSamplesRef.current.length === 0) return;
    event.preventDefault();
    const sample = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    dragSamplesRef.current = [...dragSamplesRef.current, sample]
      .filter((item) => item.time >= event.timeStamp - THROW_SAMPLE_WINDOW)
      .slice(-8);
    moveBall(sample);
  };

  const releaseBall = (event: PointerEvent<HTMLButtonElement>) => {
    if (dragSamplesRef.current.length === 0) return;
    event.preventDefault();
    event.stopPropagation();

    const releaseSample = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    const samples = [...dragSamplesRef.current, releaseSample].filter(
      (item) => item.time >= event.timeStamp - THROW_SAMPLE_WINDOW,
    );
    const first = samples[0];
    const last = samples[samples.length - 1] ?? first;
    const elapsed = Math.max((last?.time ?? 0) - (first?.time ?? 0), 16);
    const velocity: Velocity = {
      x: first && last ? ((last.x - first.x) / elapsed) * THROW_GAIN : 0,
      y: first && last ? ((last.y - first.y) / elapsed) * THROW_GAIN : 0,
    };

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragSamplesRef.current = [];
    moveBall(releaseSample);
    throwBall(velocity);
  };

  const handleBallKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (
      (event.key !== 'Enter' && event.key !== ' ') ||
      !ballPosition ||
      (ballPhase !== 'ready' && ballPhase !== 'caught')
    ) return;
    event.preventDefault();
    const direction = ballPosition.x > window.innerWidth / 2 ? -1 : 1;
    throwBall({ x: direction * 0.82, y: -0.9 });
  };

  return (
    <>
      <style>{SPRITE_KEYFRAME_STYLES}</style>
      {ballPosition ? (
        <button
          type="button"
          className={styles.thrownBall}
          style={{ left: ballPosition.x, top: ballPosition.y }}
          data-phase={ballPhase}
          data-mello-care
          aria-label="Drag and release to throw Mello’s ball"
          aria-disabled={ballPhase === 'flying' || ballPhase === 'returning'}
          onPointerDown={handleBallPointerDown}
          onPointerMove={handleBallPointerMove}
          onPointerUp={releaseBall}
          onPointerCancel={releaseBall}
          onKeyDown={handleBallKeyDown}
        >
          <Image
            src={`${MELLO_ORIGIN}/sprites/mello-fetch-ball-final.webp`}
            alt=""
            width={30}
            height={30}
            className={styles.ballSprite}
            aria-hidden="true"
          />
        </button>
      ) : null}
      {foodPosition && careAction === 'feed' ? (
        <Image
          src={activeFood.image}
          alt=""
          width={40}
          height={40}
          className={styles.foodObject}
          style={{ left: foodPosition.x, top: foodPosition.y }}
          data-phase={carePhase}
          aria-hidden="true"
        />
      ) : null}
      {!isHomeSleeping || isEnteringHome ? dogSprite : null}
      {careStatus && !isHomeSleeping && !isEnteringHome ? (
        <div
          className={styles.careStatus}
          style={{ left: position.x + 32, top: position.y - 12 }}
          role="status"
          aria-live="polite"
        >
          {careStatus}
        </div>
      ) : null}
      <div
        ref={careDockRef}
        className={`${styles.careDock} ${dockPlacement === 'centre' ? styles.careDockCentre : ''}`}
        data-mello-care
      >
        {isFoodMenuOpen ? (
          <div
            id="mello-food-picker"
            className={styles.foodPicker}
            role="group"
            aria-label="Choose Mello’s food"
          >
            {FOOD_OPTIONS.map((food) => (
              <button
                key={food.id}
                type="button"
                className={styles.foodOption}
                data-selected={activeFood.id === food.id ? 'true' : 'false'}
                aria-label={`Give Mello ${food.label.toLowerCase()}`}
                aria-pressed={activeFood.id === food.id}
                onClick={(event) => handleFoodSelection(food, event)}
              >
                <Image
                  src={food.image}
                  alt=""
                  width={34}
                  height={34}
                  aria-hidden="true"
                />
                <span>{food.label}</span>
              </button>
            ))}
          </div>
        ) : null}
        <div className={styles.careCorner} role="group" aria-label="Mello’s things">
          {CARE_ITEMS.map((item) => {
            const isActive = careAction === item.action;
            const isHomeButton = item.action === 'home';

            const itemContent = (
              <>
                <Image
                  src={item.image}
                  alt=""
                  width={item.imageSize}
                  height={item.imageSize}
                  className={
                    item.action === 'home' ? styles.homeSprite : styles.careItemSprite
                  }
                  aria-hidden="true"
                />
                {item.action === 'home' && isHomeSleeping ? (
                  <span className={styles.sleepSignal} aria-hidden="true">
                    <span>ZzzZ</span>
                    <span>Zzz</span>
                  </span>
                ) : null}
                <span className={styles.careLabel}>{item.shortLabel}</span>
              </>
            );

            const buttonLabel =
              isHomeButton && isHomeSleeping
                ? 'Wake Mello up'
                : isHomeButton
                  ? 'Send Mello home'
                  : item.label;

            const button = (
              <button
                type="button"
                ref={item.action === 'feed' ? feedButtonRef : undefined}
                className={styles.careButton}
                data-action={item.action}
                data-active={isActive || (isHomeButton && isHomeSleeping) ? 'true' : 'false'}
                data-disabled={isHomeSleeping && !isHomeButton ? 'true' : 'false'}
                aria-label={buttonLabel}
                aria-pressed={isActive || (isHomeButton && isHomeSleeping)}
                aria-disabled={isHomeSleeping && !isHomeButton}
                aria-expanded={item.action === 'feed' ? isFoodMenuOpen : undefined}
                aria-controls={item.action === 'feed' ? 'mello-food-picker' : undefined}
                onClick={(event) => handleCareAction(item.action, event)}
              >
                {itemContent}
              </button>
            );

            if (isHomeButton) {
              return <span key={item.action} className="contents">{button}</span>;
            }

            // Ball + Food ride in a slot that slides them in/out of the house.
            return (
              <span
                key={item.action}
                className={styles.toySlot}
                data-toy={item.action}
                data-stowed={toysOut ? 'false' : 'true'}
              >
                {button}
              </span>
            );
          })}
        </div>
        <details ref={creditDetailsRef} className={styles.creditDetails}>
          <summary
            className={styles.creditAvatarButton}
            aria-label="About Mello and John Phamous"
            onClick={() => setIsFoodMenuOpen(false)}
          >
            {/* John alone. Rahul's headshot sat here for a few commits, but it
                is already the first thing on the page in the bio, and a second
                copy in the opposite corner read as a duplicate rather than a
                pairing. The popover still says whose dog this is and who
                adopted the pixel one. */}
            <Image
              src={`${MELLO_ORIGIN}/credits/john-phamous.webp`}
              alt="John Phamous"
              width={56}
              height={56}
              className={styles.creditAvatar}
            />
          </summary>
          <div className={styles.creditPopover}>
            <p>
              <span translate="no">Mello</span> is John’s dog. I adopted his pixel twin so this
              page has somewhere to fidget: he follows the cursor, naps when left alone, and goes
              home to his kennel in the corner.
            </p>
            <p>
              Throw the ball by dragging and letting go. Feed him from the bowl. He has opinions
              about which food he gets.
            </p>
            {/* Last, not first. The credit is worth keeping and worth reading,
                but what the thing does is what a visitor wants first. */}
            <a
              className={styles.creditLink}
              href="https://x.com/JohnPhamous"
              target="_blank"
              rel="noreferrer"
              translate="no"
            >
              John Phamous
              <span>@JohnPhamous</span>
            </a>
          </div>
        </details>
      </div>
    </>
  );
}

export default DogFollower;
