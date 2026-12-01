export interface RiceGrain {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot: number;
  shade: string;
  isForeground: boolean;
}

export interface Weevil {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSpeed: number;
  scurryTimer: number;
  size: number;
  rotation: number;
  legsPhase: number;
  opacity: number;
  isDying: boolean;
  scale: number;
  changeDirTimer: number;
  idlePauseTimer?: number; // When > 0, weevil rests and stays still in place
  variant?: 'normal' | 'fast' | 'fat';
}

export interface Ghost {
  id: number;
  x: number;
  y: number;
  frameIndex?: number;
  floatSpeed: number;
  zoomSpeed: number;
  scale: number;
  rotation: number;
  opacity: number;
  fadeSpeed: number;
  wavePhase: number;
  wingPhase: number;
  size: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  decay: number;
}

export interface FloatingText {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  opacity: number;
  scale: number;
  vy: number;
}

export interface HerbItem {
  id: number;
  x: number;
  y: number;
  vx?: number;
  vy?: number;
  rotation: number;
  scale: number;
  frameIndex: number; // 0..11 (0-3: chili, 4-7: lime leaf, 8-11: garlic)
  category: 'chili' | 'lime' | 'garlic';
  isForeground: boolean;
  isDragging?: boolean;
}

export interface RitualEffect {
  kind: 'y' | 'circle';
  x: number;
  y: number;
  radius: number;
  progress: number; // 0 -> 1
  points: { x: number; y: number }[];
  junction?: { x: number; y: number };
}

export type GameDifficulty = 'easy' | 'normal' | 'hard' | 'extreme';

export interface DifficultyConfig {
  name: string;
  count: number;
  description: string;
  speedMultiplier: number;
}

export interface RankEntry {
  id: string;
  name: string;
  difficulty: GameDifficulty;
  totalWeevils: number;
  stars: number; // 1..3 stars
  elapsedTime: number; // Clear time in seconds
  maxCombo: number;
  accuracy: number;
  createdAt: number;
}
