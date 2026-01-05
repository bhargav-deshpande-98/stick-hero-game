import type { GameConfig, Platform } from './types'

// Generate a platform
export function generatePlatform(x: number, config: GameConfig, score: number): Platform {
  // Width gets narrower as score increases
  const widthReduction = Math.min(score * 2, config.platformMaxWidth - config.platformMinWidth - 10)
  const minW = config.platformMinWidth
  const maxW = Math.max(config.platformMinWidth + 10, config.platformMaxWidth - widthReduction)
  const width = minW + Math.random() * (maxW - minW)
  
  return {
    x,
    width,
    hasSweetSpot: true,
    sweetSpotX: x + width / 2, // Center of platform
  }
}

// Create initial platform
export function createStartPlatform(config: GameConfig): Platform {
  return {
    x: 20,
    width: config.startPlatformWidth,
    hasSweetSpot: false,
    sweetSpotX: 0,
  }
}
