export type AnimationState = 'walking' | 'sitting' | 'barking';
export type Direction = 'left' | 'right';
export type CareAction = 'home' | 'feed' | 'play';
export type CarePhase = 'idle' | 'moving' | 'reacting';
export type BallPhase = 'off' | 'ready' | 'dragging' | 'flying' | 'returning' | 'caught';

export interface Position {
  x: number;
  y: number;
}

export interface Velocity {
  x: number;
  y: number;
}

export interface CareTarget {
  action: CareAction;
  position: Position;
  foodPosition?: Position;
}

export interface AnimationConfig {
  row: number;
  frames: number;
  duration: number;
  loop?: boolean;
  loopCount?: number;
}

export interface SpriteConfig {
  frameWidth: number;
  frameHeight: number;
  renderedWidth: number;
  renderedHeight: number;
  gutter: number;
  spriteSheet: string;
  animations: Record<AnimationState, AnimationConfig>;
  walkSpeed: number;
  cursorOffset: Position;
  idleThreshold: number;
  maxSpeedMultiplier: number;
  maxBoostClicks: number;
  boostDecayInterval: number;
  idleDeadZone: number;
  scrollIdleThreshold: number;
  mobileBottomOffset: number;
}

export interface DogState {
  animation: AnimationState;
  direction: Direction;
  position: Position;
  targetPosition: Position;
  isIdle: boolean;
  isVisible: boolean;
}
