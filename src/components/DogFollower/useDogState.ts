import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimationState,
  BallPhase,
  CareAction,
  CarePhase,
  CareTarget,
  Direction,
  Position,
  Velocity,
} from './types';
import {
  BALL_PHYSICS,
  CARE_REACTION_DURATION,
  IDLE_ANIMATIONS,
  SPRITE_CONFIG,
} from './config';
import { dogSound } from './sound';

/* ─────────────────────────────────────────────────────────
 * MELLO CARE STORYBOARD
 *
 *    0ms   visitor chooses Home, Food, or Ball
 *    0ms   Mello walks to the selected object
 * arrival  Mello sits, eats, or celebrates the catch
 * 1400ms+  the object settles and cursor-following resumes
 * ───────────────────────────────────────────────────────── */

const CARE_STATUS: Record<CareAction, string> = {
  home: 'Cozy time',
  feed: 'Snack time',
  play: 'Good catch!',
};

const BALL_STATUS: Record<Exclude<BallPhase, 'off'>, string> = {
  ready: 'Drag & throw',
  dragging: 'Aim…',
  flying: 'Go Mello!',
  returning: 'Bringing it back…',
  caught: 'Good catch!',
};

const BALL_MOUTH_ANCHOR: Record<Direction, Position> = {
  left: { x: 13, y: 35 },
  right: { x: 51, y: 35 },
};

const SETTLED_BALL_PHASES = new Set<BallPhase>(['ready', 'dragging', 'caught']);

function clampToViewport(pos: Position): Position {
  if (typeof window === 'undefined') return pos;
  const maxX = window.innerWidth - SPRITE_CONFIG.renderedWidth;
  const maxY = window.innerHeight - SPRITE_CONFIG.renderedHeight;
  return {
    x: Math.max(0, Math.min(pos.x, maxX)),
    y: Math.max(0, Math.min(pos.y, maxY)),
  };
}

function clampBallToViewport(pos: Position): Position {
  if (typeof window === 'undefined') return pos;
  const { radius, bottomClearance } = BALL_PHYSICS;
  return {
    x: Math.max(radius, Math.min(pos.x, window.innerWidth - radius)),
    y: Math.max(radius, Math.min(pos.y, window.innerHeight - bottomClearance)),
  };
}

function getDirectionTowardPoint(point: Position, dog: Position): Direction {
  return point.x >= dog.x + SPRITE_CONFIG.renderedWidth / 2 ? 'right' : 'left';
}

function getDogTargetForPoint(point: Position, dog: Position): Position {
  const facing = getDirectionTowardPoint(point, dog);
  const mouth = BALL_MOUTH_ANCHOR[facing];
  return clampToViewport({ x: point.x - mouth.x, y: point.y - mouth.y });
}

function getBallAtMouth(dog: Position, facing: Direction): Position {
  const mouth = BALL_MOUTH_ANCHOR[facing];
  return clampBallToViewport({ x: dog.x + mouth.x, y: dog.y + mouth.y });
}

function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

interface UseDogStateReturn {
  position: Position;
  animation: AnimationState;
  direction: Direction;
  isVisible: boolean;
  careAction: CareAction | null;
  carePhase: CarePhase;
  careStatus: string | null;
  foodPosition: Position | null;
  ballPosition: Position | null;
  ballPhase: BallPhase;
  isHomeSleeping: boolean;
  toggleBallMode: (position: Position) => void;
  beginBallDrag: (position: Position) => void;
  moveBall: (position: Position) => void;
  throwBall: (velocity: Velocity) => void;
  startCareAction: (target: CareTarget) => void;
  wakeMello: (position: Position) => void;
  onAnimationEnd: () => void;
}

interface UseDogStateOptions {
  /**
   * Skip the nap. /mello exists to be played with, so Mello is already out of
   * the house there and the wake step would just be a gate in front of the
   * only thing on the page. Touch already started awake for its own reason —
   * there is no cursor to sleep through — so this only changes desktop.
   */
  startAwake?: boolean;
  /**
   * Stops Mello being driven by the cursor. Following the pointer is ambient
   * motion nobody asked for, which is exactly what the setting is about; the
   * ball and the bowl still move him, because someone chose that.
   */
  reducedMotion?: boolean;
}

export function useDogState({
  startAwake = false,
  reducedMotion = false,
}: UseDogStateOptions = {}): UseDogStateReturn {
  const isTouch = typeof window !== 'undefined' && isTouchDevice();
  const startsSleeping = !isTouch && !startAwake;

  const [position, setPosition] = useState<Position>(() => {
    if (typeof window === 'undefined') return { x: 0, y: 0 };
    if (isTouch) {
      return {
        x: 0,
        y: window.innerHeight - SPRITE_CONFIG.renderedHeight - SPRITE_CONFIG.mobileBottomOffset,
      };
    }
    return {
      x: window.innerWidth - SPRITE_CONFIG.renderedWidth - 20,
      y: 20,
    };
  });
  const [targetPosition, setTargetPosition] = useState<Position>(position);
  const [idleAnimation, setIdleAnimation] = useState<AnimationState>('sitting');
  // Mello rests at the bottom-left, so face it into the page (right) rather
  // than toward the edge. This used to be `isTouch ? 'right' : 'left'`, because
  // only touch rested bottom-left while the desktop dock sat bottom-right and
  // faced left for the same reason. The dock moved, so the exception went with
  // it and the rule is now unconditional.
  const [direction, setDirection] = useState<Direction>('right');
  const [isIdle, setIsIdle] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [hasReachedTarget, setHasReachedTarget] = useState(true);
  const [boostLevel, setBoostLevel] = useState(0);
  const [careAction, setCareAction] = useState<CareAction | null>(null);
  const [carePhase, setCarePhase] = useState<CarePhase>('idle');
  const [foodPosition, setFoodPosition] = useState<Position | null>(null);
  const [ballPosition, setBallPosition] = useState<Position | null>(null);
  const [ballPhase, setBallPhase] = useState<BallPhase>('off');
  const [isHomeSleeping, setIsHomeSleeping] = useState(startsSleeping);

  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastIdleAnimationRef = useRef<AnimationState | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const boostDecayRef = useRef<NodeJS.Timeout | null>(null);
  const positionRef = useRef(position);
  const isIdleRef = useRef(isIdle);
  const hasReachedTargetRef = useRef(hasReachedTarget);
  const careActionRef = useRef<CareAction | null>(null);
  const careTimerRef = useRef<NodeJS.Timeout | null>(null);
  const foodPositionRef = useRef<Position | null>(null);
  const ballPositionRef = useRef<Position | null>(null);
  const ballVelocityRef = useRef<Velocity>({ x: 0, y: 0 });
  const ballPhaseRef = useRef<BallPhase>('off');
  const ballModeRef = useRef(false);
  const ballFrameRef = useRef<number | null>(null);
  const cursorPositionRef = useRef<Position>(position);
  const isHomeSleepingRef = useRef(startsSleeping);

  useEffect(() => {
    positionRef.current = position;
  }, [position]);

  useEffect(() => {
    isIdleRef.current = isIdle;
  }, [isIdle]);

  useEffect(() => {
    hasReachedTargetRef.current = hasReachedTarget;
  }, [hasReachedTarget]);

  useEffect(() => {
    careActionRef.current = careAction;
  }, [careAction]);

  useEffect(() => {
    isHomeSleepingRef.current = isHomeSleeping;
  }, [isHomeSleeping]);

  const selectRandomIdle = useCallback((): AnimationState => {
    const available = IDLE_ANIMATIONS.filter((a) => a !== lastIdleAnimationRef.current);
    const selected = available[Math.floor(Math.random() * available.length)];
    lastIdleAnimationRef.current = selected;
    return selected;
  }, []);

  // Mouse tracking (desktop only)
  useEffect(() => {
    if (typeof window === 'undefined' || isTouch) return;
    // Reduced motion: he holds his spot instead of tracking the pointer.
    if (reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorPositionRef.current = { x: e.clientX, y: e.clientY };
      if (isHomeSleepingRef.current) return;
      if (careActionRef.current) return;

      const newTarget = clampToViewport({
        x: e.clientX - SPRITE_CONFIG.cursorOffset.x,
        y: e.clientY - SPRITE_CONFIG.cursorOffset.y,
      });

      if (isIdleRef.current && hasReachedTargetRef.current) {
        const dx = newTarget.x - positionRef.current.x;
        const dy = newTarget.y - positionRef.current.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < SPRITE_CONFIG.idleDeadZone) {
          return;
        }
      }

      setTargetPosition(newTarget);
      isIdleRef.current = false;
      setIsIdle(false);
      hasReachedTargetRef.current = false;
      setHasReachedTarget(false);

      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
      idleTimerRef.current = setTimeout(() => {
        isIdleRef.current = true;
        setIsIdle(true);
        if (hasReachedTargetRef.current) {
          setIdleAnimation(selectRandomIdle());
        }
      }, SPRITE_CONFIG.idleThreshold);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
    };
  }, [selectRandomIdle, isTouch, reducedMotion]);

  // Touch devices: Mello does not follow scroll — the movement felt broken and
  // janky. It simply rests at its bottom-left spot and cycles idle animations.
  // (No scroll listener; the initial touch position above is the resting spot.)

  // Visibility handling (desktop only)
  useEffect(() => {
    if (typeof window === 'undefined' || isTouch) return;

    const handleLeave = () => setIsVisible(true);
    const handleEnter = () => setIsVisible(true);

    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [isTouch]);

  // Click/tap handler for speed boost
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || event.detail > 1) return;
      if (isHomeSleepingRef.current) return;

      const selection = window.getSelection();
      if (selection && !selection.isCollapsed) return;

      // Ambient reactions belong to empty canvas clicks only. Text, links,
      // controls, tooltip triggers, and other authored content should keep
      // their native select/copy behavior without also summoning Mello.
      if (!target.matches('html, body, main')) return;

      setBoostLevel((prev) => Math.min(prev + 1, SPRITE_CONFIG.maxBoostClicks));
      dogSound.playBark();
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  // Boost decay over time
  useEffect(() => {
    if (boostLevel === 0 || careAction) return;

    boostDecayRef.current = setTimeout(() => {
      setBoostLevel((prev) => Math.max(prev - 1, 0));
    }, SPRITE_CONFIG.boostDecayInterval);

    return () => {
      if (boostDecayRef.current) {
        clearTimeout(boostDecayRef.current);
      }
    };
  }, [boostLevel, careAction]);

  // Movement loop
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const boostRatio = boostLevel / SPRITE_CONFIG.maxBoostClicks;
    const speedMultiplier = 1 + boostRatio * (SPRITE_CONFIG.maxSpeedMultiplier - 1);
    const currentSpeed = SPRITE_CONFIG.walkSpeed * speedMultiplier;

    const updatePosition = () => {
      setPosition((currentPos) => {
        const activeCareAction = careActionRef.current;
        const activeFoodPosition = foodPositionRef.current;
        const activeBallPosition = ballPositionRef.current;
        const activeBallPhase = ballPhaseRef.current;
        const shouldHoldPosition =
          activeCareAction === 'play' && SETTLED_BALL_PHASES.has(activeBallPhase);
        const activePoint =
          activeBallPhase === 'flying'
            ? activeBallPosition
            : activeBallPhase === 'returning'
              ? cursorPositionRef.current
              : activeCareAction === 'feed'
                ? activeFoodPosition
                : null;
        const movementTarget = shouldHoldPosition
          ? currentPos
          : activePoint
            ? getDogTargetForPoint(activePoint, currentPos)
            : targetPosition;
        const dx = movementTarget.x - currentPos.x;
        const dy = movementTarget.y - currentPos.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const movementDirection = activePoint
          ? getDirectionTowardPoint(activePoint, currentPos)
          : null;

        if (distance < currentSpeed) {
          if (!hasReachedTargetRef.current) {
            if (activeCareAction === 'play' && activeBallPhase === 'flying') {
              const catchDirection = movementDirection ?? (dx >= 0 ? 'right' : 'left');
              const catchPosition = clampToViewport(movementTarget);
              const carriedBall = getBallAtMouth(catchPosition, catchDirection);

              ballPhaseRef.current = 'returning';
              ballPositionRef.current = carriedBall;
              ballVelocityRef.current = { x: 0, y: 0 };
              hasReachedTargetRef.current = false;
              isIdleRef.current = false;

              setDirection(catchDirection);
              setBallPhase('returning');
              setBallPosition(carriedBall);
              setCarePhase('moving');
              setHasReachedTarget(false);
              setIsIdle(false);
              setBoostLevel(SPRITE_CONFIG.maxBoostClicks);
              return catchPosition;
            }

            hasReachedTargetRef.current = true;
            setHasReachedTarget(true);
            setBoostLevel(0);
            if (activeCareAction === 'play' && activeBallPhase === 'returning') {
              const handoffDirection = movementDirection ?? (dx >= 0 ? 'right' : 'left');
              const handoffPosition = clampToViewport(movementTarget);
              const droppedBall = clampBallToViewport(cursorPositionRef.current);

              ballPhaseRef.current = 'caught';
              ballPositionRef.current = droppedBall;
              // Nudged out of his mouth rather than switched off. Zero velocity
              // left the ball hanging at whatever height the cursor was, which
              // is the one moment in the cycle that read as a bug rather than a
              // toy. A small push the way he is facing, plus a little lift, and
              // the solver takes it to the floor.
              ballVelocityRef.current = {
                x: handoffDirection === 'right' ? 0.16 : -0.16,
                y: -0.14,
              };
              isIdleRef.current = true;

              setDirection(handoffDirection);
              setBallPhase('caught');
              setBallPosition(droppedBall);
              setTargetPosition(handoffPosition);
              setIsIdle(true);
              setIdleAnimation('barking');
              setCarePhase('reacting');
              dogSound.playBark();
              return handoffPosition;
            }

            // Keep the direction set by travel so Mello does not flip and
            // moonwalk at the end of a cursor-following movement.
            if (activeCareAction) {
              if (activeCareAction === 'play') {
                ballVelocityRef.current = { x: 0, y: 0 };
              } else if (activeCareAction === 'home') {
                isHomeSleepingRef.current = true;
                setIsHomeSleeping(true);
              }
              isIdleRef.current = true;
              setTargetPosition(movementTarget);
              setIsIdle(true);
              setIdleAnimation(activeCareAction === 'play' ? 'barking' : 'sitting');
              setCarePhase('reacting');
              if (activeCareAction === 'play') dogSound.playBark();
            } else if (isIdleRef.current) {
              setIdleAnimation(selectRandomIdle());
            }
          }
          return clampToViewport(movementTarget);
        }

        const nextDirection = movementDirection ?? (dx > 0 ? 'right' : 'left');
        if ((!isTouch || activePoint) && Math.abs(dx) > 0.5) {
          setDirection(nextDirection);
        }

        const ratio = currentSpeed / distance;
        const nextPosition = clampToViewport({
          x: currentPos.x + dx * ratio,
          y: currentPos.y + dy * ratio,
        });

        if (activeBallPhase === 'returning') {
          const carriedBall = getBallAtMouth(nextPosition, nextDirection);
          ballPositionRef.current = carriedBall;
          setBallPosition(carriedBall);
        }

        return nextPosition;
      });

      animationFrameRef.current = requestAnimationFrame(updatePosition);
    };

    animationFrameRef.current = requestAnimationFrame(updatePosition);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [targetPosition, boostLevel, selectRandomIdle, isTouch]);

  // Runs for `caught` as well as `flying`. A ball Mello has just dropped used to
  // be parked at the cursor with zero velocity and no simulation, so it hung in
  // mid-air wherever the pointer happened to be. Now it falls out of his mouth
  // and settles, which is the same solver either way; the only difference is
  // that a settled `caught` ball stops the loop instead of idling a rAF for as
  // long as the ball is on screen. A thrown ball keeps its loop alive because
  // Mello is on his way to fetch it.
  useEffect(() => {
    if (ballPhase !== 'flying' && ballPhase !== 'caught') return;

    let lastTime = performance.now();

    const updateBall = (now: number) => {
      const phase = ballPhaseRef.current;
      if ((phase !== 'flying' && phase !== 'caught') || !ballPositionRef.current) return;

      const delta = Math.min(now - lastTime, 32);
      lastTime = now;
      const frameRatio = delta / (1000 / 60);
      const next = { ...ballPositionRef.current };
      const velocity = { ...ballVelocityRef.current };
      const floor = window.innerHeight - BALL_PHYSICS.bottomClearance;
      const rightWall = window.innerWidth - BALL_PHYSICS.radius;

      velocity.y += BALL_PHYSICS.gravity * delta;
      next.x += velocity.x * delta;
      next.y += velocity.y * delta;

      if (next.x <= BALL_PHYSICS.radius) {
        next.x = BALL_PHYSICS.radius;
        velocity.x = Math.abs(velocity.x) * BALL_PHYSICS.bounce;
      } else if (next.x >= rightWall) {
        next.x = rightWall;
        velocity.x = -Math.abs(velocity.x) * BALL_PHYSICS.bounce;
      }

      if (next.y <= BALL_PHYSICS.radius) {
        next.y = BALL_PHYSICS.radius;
        velocity.y = Math.abs(velocity.y) * BALL_PHYSICS.bounce;
      } else if (next.y >= floor) {
        next.y = floor;
        velocity.y =
          Math.abs(velocity.y) > BALL_PHYSICS.stopSpeed
            ? -Math.abs(velocity.y) * BALL_PHYSICS.bounce
            : 0;
        velocity.x *= Math.pow(BALL_PHYSICS.groundFriction, frameRatio);
      } else {
        velocity.x *= Math.pow(BALL_PHYSICS.airDrag, frameRatio);
        velocity.y *= Math.pow(BALL_PHYSICS.airDrag, frameRatio);
      }

      if (
        next.y === floor &&
        Math.abs(velocity.x) < BALL_PHYSICS.stopSpeed &&
        Math.abs(velocity.y) < BALL_PHYSICS.stopSpeed
      ) {
        velocity.x = 0;
        velocity.y = 0;
      }

      ballPositionRef.current = next;
      ballVelocityRef.current = velocity;
      setBallPosition(next);

      // A dropped ball that has come to rest is done: stop the loop rather than
      // burn a frame a second holding a stationary ball in place. A flying one
      // keeps going, because Mello is still running at it.
      if (phase === 'caught' && velocity.x === 0 && velocity.y === 0 && next.y === floor) {
        ballFrameRef.current = null;
        return;
      }

      ballFrameRef.current = requestAnimationFrame(updateBall);
    };

    ballFrameRef.current = requestAnimationFrame(updateBall);
    return () => {
      if (ballFrameRef.current) cancelAnimationFrame(ballFrameRef.current);
      ballFrameRef.current = null;
    };
  }, [ballPhase]);

  const disableBallMode = useCallback(() => {
    if (ballFrameRef.current) cancelAnimationFrame(ballFrameRef.current);
    if (careTimerRef.current) clearTimeout(careTimerRef.current);
    ballFrameRef.current = null;
    ballModeRef.current = false;
    ballPhaseRef.current = 'off';
    ballPositionRef.current = null;
    foodPositionRef.current = null;
    ballVelocityRef.current = { x: 0, y: 0 };
    careActionRef.current = null;
    isIdleRef.current = true;
    hasReachedTargetRef.current = true;

    setBallPhase('off');
    setBallPosition(null);
    setFoodPosition(null);
    setCareAction(null);
    setCarePhase('idle');
    setTargetPosition(positionRef.current);
    setIsIdle(true);
    setHasReachedTarget(true);
    setBoostLevel(0);
    setIdleAnimation(selectRandomIdle());
  }, [selectRandomIdle]);

  const toggleBallMode = useCallback(
    (position: Position) => {
      if (isHomeSleepingRef.current) return;

      if (ballModeRef.current) {
        disableBallMode();
        return;
      }

      if (careTimerRef.current) clearTimeout(careTimerRef.current);
      const next = clampBallToViewport(position);
      cursorPositionRef.current = next;
      ballModeRef.current = true;
      ballPhaseRef.current = 'ready';
      ballPositionRef.current = next;
      foodPositionRef.current = null;
      ballVelocityRef.current = { x: 0, y: 0 };
      careActionRef.current = 'play';
      isIdleRef.current = true;
      hasReachedTargetRef.current = true;

      setBallPhase('ready');
      setBallPosition(next);
      setFoodPosition(null);
      setCareAction('play');
      setCarePhase('idle');
      setTargetPosition(positionRef.current);
      setIsIdle(true);
      setHasReachedTarget(true);
      setBoostLevel(0);
      setIdleAnimation('sitting');
    },
    [disableBallMode],
  );

  const beginBallDrag = useCallback((position: Position) => {
    if (isHomeSleepingRef.current) return;
    if (!ballModeRef.current) return;
    if (careTimerRef.current) clearTimeout(careTimerRef.current);
    if (ballFrameRef.current) cancelAnimationFrame(ballFrameRef.current);

    const next = clampBallToViewport(position);
    cursorPositionRef.current = next;
    ballPhaseRef.current = 'dragging';
    ballPositionRef.current = next;
    ballVelocityRef.current = { x: 0, y: 0 };
    isIdleRef.current = true;

    setBallPhase('dragging');
    setBallPosition(next);
    setCarePhase('idle');
    setIsIdle(true);
    setBoostLevel(0);
  }, []);

  const moveBall = useCallback((position: Position) => {
    if (isHomeSleepingRef.current) return;
    if (ballPhaseRef.current !== 'dragging') return;
    const next = clampBallToViewport(position);
    cursorPositionRef.current = next;
    ballPositionRef.current = next;
    setBallPosition(next);
  }, []);

  const throwBall = useCallback((velocity: Velocity) => {
    if (
      isHomeSleepingRef.current ||
      !ballModeRef.current ||
      !ballPositionRef.current ||
      !['ready', 'dragging', 'caught'].includes(ballPhaseRef.current)
    ) return;

    let nextVelocity = velocity;
    const speed = Math.hypot(velocity.x, velocity.y);
    if (speed < 0.08) {
      nextVelocity = {
        x: ballPositionRef.current.x > window.innerWidth / 2 ? -0.72 : 0.72,
        y: -0.82,
      };
    } else if (speed > BALL_PHYSICS.maxThrowSpeed) {
      const scale = BALL_PHYSICS.maxThrowSpeed / speed;
      nextVelocity = { x: velocity.x * scale, y: velocity.y * scale };
    }

    ballVelocityRef.current = nextVelocity;
    ballPhaseRef.current = 'flying';
    isIdleRef.current = false;
    hasReachedTargetRef.current = false;

    setBallPhase('flying');
    setCarePhase('moving');
    setTargetPosition(getDogTargetForPoint(ballPositionRef.current, positionRef.current));
    setIsIdle(false);
    setHasReachedTarget(false);
    setBoostLevel(SPRITE_CONFIG.maxBoostClicks);
  }, []);

  const startCareAction = useCallback((target: CareTarget) => {
    if (isHomeSleepingRef.current && target.action !== 'home') return;

    if (ballModeRef.current) disableBallMode();
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    if (careTimerRef.current) clearTimeout(careTimerRef.current);

    const nextPosition = clampToViewport(target.position);
    const nextFoodPosition = target.action === 'feed' ? target.foodPosition ?? null : null;
    careActionRef.current = target.action;
    foodPositionRef.current = nextFoodPosition;
    isIdleRef.current = false;
    hasReachedTargetRef.current = false;

    setCareAction(target.action);
    setCarePhase('moving');
    setFoodPosition(nextFoodPosition);
    setBallPosition(null);
    setTargetPosition(nextPosition);
    setIsIdle(false);
    setHasReachedTarget(false);
    setBoostLevel(SPRITE_CONFIG.maxBoostClicks);
  }, [disableBallMode]);

  const wakeMello = useCallback((position: Position) => {
    if (ballFrameRef.current) cancelAnimationFrame(ballFrameRef.current);
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    if (careTimerRef.current) clearTimeout(careTimerRef.current);

    const startPosition = clampToViewport(position);
    const nextTarget = clampToViewport({
      x: cursorPositionRef.current.x - SPRITE_CONFIG.cursorOffset.x,
      y: cursorPositionRef.current.y - SPRITE_CONFIG.cursorOffset.y,
    });

    ballFrameRef.current = null;
    ballModeRef.current = false;
    ballPhaseRef.current = 'off';
    ballPositionRef.current = null;
    foodPositionRef.current = null;
    ballVelocityRef.current = { x: 0, y: 0 };
    careActionRef.current = null;
    isHomeSleepingRef.current = false;
    isIdleRef.current = false;
    hasReachedTargetRef.current = false;
    positionRef.current = startPosition;

    setIsHomeSleeping(false);
    setCareAction(null);
    setCarePhase('idle');
    setBallPhase('off');
    setBallPosition(null);
    setFoodPosition(null);
    setPosition(startPosition);
    setTargetPosition(nextTarget);
    setIsIdle(false);
    setHasReachedTarget(false);
    setBoostLevel(SPRITE_CONFIG.maxBoostClicks);
    setIdleAnimation('sitting');
  }, []);

  useEffect(() => {
    if (!careAction || carePhase !== 'reacting') return;

    careTimerRef.current = setTimeout(() => {
      if (careAction === 'play' && ballModeRef.current) {
        ballPhaseRef.current = 'ready';
        ballVelocityRef.current = { x: 0, y: 0 };
        setBallPhase('ready');
        setCarePhase('idle');
        setIdleAnimation('sitting');
        return;
      }

      if (careAction === 'home' && isHomeSleepingRef.current) {
        careActionRef.current = null;
        foodPositionRef.current = null;
        ballPositionRef.current = null;
        ballVelocityRef.current = { x: 0, y: 0 };
        setCareAction(null);
        setCarePhase('idle');
        setFoodPosition(null);
        setBallPosition(null);
        setTargetPosition(positionRef.current);
        setIsIdle(true);
        setHasReachedTarget(true);
        setBoostLevel(0);
        setIdleAnimation('sitting');
        return;
      }

      careActionRef.current = null;
      foodPositionRef.current = null;
      setCareAction(null);
      setCarePhase('idle');
      setFoodPosition(null);
      setBallPosition(null);
      setIdleAnimation(selectRandomIdle());
    }, CARE_REACTION_DURATION[careAction]);

    return () => {
      if (careTimerRef.current) clearTimeout(careTimerRef.current);
    };
  }, [careAction, carePhase, selectRandomIdle]);

  useEffect(() => {
    return () => {
      if (careTimerRef.current) clearTimeout(careTimerRef.current);
      if (ballFrameRef.current) cancelAnimationFrame(ballFrameRef.current);
    };
  }, []);

  // Idle expressions normally advance on the CSS `animationend` event, but iOS
  // Safari fires it unreliably for these sprite-sheet step animations, which
  // leaves Mello frozen on his first idle pose. This timer is a fallback keyed
  // to each animation's total run time: on browsers where `animationend` works
  // it advances the loop first (resetting this timer via the idleAnimation dep),
  // and on iOS this timer keeps the expressions cycling on its own.
  useEffect(() => {
    if (careAction || !isIdle || !hasReachedTarget) return;
    const config = SPRITE_CONFIG.animations[idleAnimation];
    if (!config) return;
    const iterations = config.loop ? 1 : config.loopCount ?? 1;
    const totalMs = config.duration * iterations * 1000;
    const timer = window.setTimeout(() => {
      const next = selectRandomIdle();
      if (next === 'barking') dogSound.playBark();
      setIdleAnimation(next);
    }, totalMs + 250);
    return () => window.clearTimeout(timer);
  }, [idleAnimation, careAction, isIdle, hasReachedTarget, selectRandomIdle]);

  // Handle animation end for idle animations + bark sound
  const onAnimationEnd = useCallback(() => {
    if (!careActionRef.current && isIdleRef.current && hasReachedTargetRef.current) {
      const next = selectRandomIdle();
      if (next === 'barking') {
        dogSound.playBark();
      }
      setIdleAnimation(next);
    }
  }, [selectRandomIdle]);

  const animation = isIdle && hasReachedTarget ? idleAnimation : 'walking';
  const careStatus =
    ballPhase !== 'off'
      ? BALL_STATUS[ballPhase]
      : careAction && carePhase === 'reacting'
        ? CARE_STATUS[careAction]
        : null;

  return {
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
  };
}
