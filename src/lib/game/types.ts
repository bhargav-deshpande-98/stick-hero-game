// Game state types
export type GameState = 'idle' | 'growing' | 'falling' | 'walking' | 'transitioning' | 'dying' | 'gameover'

// Game configuration
export interface GameConfig {
  width: number
  height: number
  // Ground
  groundY: number
  // Platforms
  platformMinWidth: number
  platformMaxWidth: number
  platformHeight: number
  minGap: number
  maxGap: number
  // Sweet spot
  sweetSpotWidth: number
  // Player
  playerWidth: number
  playerHeight: number
  walkSpeed: number
  // Stick
  stickGrowSpeed: number
  stickFallSpeed: number
  stickWidth: number
  // Starting platform
  startPlatformWidth: number
}

// Platform
export interface Platform {
  x: number
  width: number
  hasSweetSpot: boolean
  sweetSpotX: number
}

// Player
export interface Player {
  x: number
  y: number
  angle: number
  fallSpeed: number
}

// Stick
export interface Stick {
  x: number
  length: number
  angle: number
  targetAngle: number
}

// Particle
export interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
  color: string
}

// Bonus text
export interface BonusText {
  y: number
  alpha: number
}

// Complete game state
export interface GameData {
  state: GameState
  config: GameConfig
  platforms: Platform[]
  player: Player
  stick: Stick
  particles: Particle[]
  score: number
  highScore: number
  cameraX: number
  targetCameraX: number
  bonusText: BonusText
  walkSoundTimer: number
  stickSuccess?: boolean
  hitSweetSpot?: boolean
}
