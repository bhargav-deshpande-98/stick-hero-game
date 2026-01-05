import type { GameConfig } from './types'

// Create game configuration based on screen size
export const createGameConfig = (width: number, height: number): GameConfig => {
  const scale = Math.min(width / 400, height / 700)
  
  return {
    width,
    height,
    // Ground
    groundY: height * 0.7,
    // Platforms
    platformMinWidth: 30 * scale,
    platformMaxWidth: 80 * scale,
    platformHeight: 150 * scale,
    minGap: 50 * scale,
    maxGap: 180 * scale,
    // Sweet spot
    sweetSpotWidth: 10 * scale,
    // Player
    playerWidth: 20 * scale,
    playerHeight: 40 * scale,
    walkSpeed: 3 * scale,
    // Stick
    stickGrowSpeed: 4 * scale,
    stickFallSpeed: 5,
    stickWidth: 6 * scale,
    // Starting platform
    startPlatformWidth: 100 * scale,
  }
}

// Colors
export const COLORS = {
  background: '#87CEEB',
  backgroundGradient: '#E0F4FF',
  platform: '#2c2c2c',
  platformTop: '#3d3d3d',
  sweetSpot: '#ff4757',
  player: '#2c2c2c',
  playerDetail: '#4a4a4a',
  stick: '#2c2c2c',
  scoreText: '#2c2c2c',
  bonusText: '#ff4757',
}
