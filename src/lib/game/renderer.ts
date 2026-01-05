import type { GameData, GameConfig, Platform, Particle } from './types'
import { COLORS } from './constants'

// Draw background
export function drawBackground(ctx: CanvasRenderingContext2D, config: GameConfig) {
  const gradient = ctx.createLinearGradient(0, 0, 0, config.height)
  gradient.addColorStop(0, COLORS.backgroundGradient)
  gradient.addColorStop(1, COLORS.background)
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, config.width, config.height)
}

// Draw platform
export function drawPlatform(ctx: CanvasRenderingContext2D, platform: Platform, config: GameConfig) {
  const y = config.groundY
  const height = config.platformHeight
  
  // Main platform body
  ctx.fillStyle = COLORS.platform
  ctx.fillRect(platform.x, y, platform.width, height)
  
  // Platform top
  ctx.fillStyle = COLORS.platformTop
  ctx.fillRect(platform.x, y, platform.width, 5)
  
  // Sweet spot (red zone in center)
  if (platform.hasSweetSpot) {
    const spotWidth = config.sweetSpotWidth
    ctx.fillStyle = COLORS.sweetSpot
    ctx.fillRect(
      platform.sweetSpotX - spotWidth / 2,
      y,
      spotWidth,
      5
    )
  }
}

// Draw player
export function drawPlayer(ctx: CanvasRenderingContext2D, player: GameData['player'], config: GameConfig) {
  const { x, y, angle } = player
  const w = config.playerWidth
  const h = config.playerHeight
  
  ctx.save()
  ctx.translate(x, y)
  
  if (angle) {
    ctx.rotate(angle)
  }
  
  // Body
  ctx.fillStyle = COLORS.player
  ctx.fillRect(-w / 2, -h, w, h)
  
  // Head
  ctx.beginPath()
  ctx.arc(0, -h - w / 2, w / 2, 0, Math.PI * 2)
  ctx.fill()
  
  // Legs (simple)
  ctx.fillRect(-w / 2, 0, w / 3, 5)
  ctx.fillRect(w / 6, 0, w / 3, 5)
  
  ctx.restore()
}

// Draw stick
export function drawStick(ctx: CanvasRenderingContext2D, stick: GameData['stick'], config: GameConfig) {
  if (stick.length <= 0) return
  
  const { x, length, angle } = stick
  const y = config.groundY
  
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  
  ctx.fillStyle = COLORS.stick
  ctx.fillRect(-config.stickWidth / 2, -length, config.stickWidth, length)
  
  ctx.restore()
}

// Draw particles
export function drawParticles(ctx: CanvasRenderingContext2D, particles: Particle[]) {
  particles.forEach(p => {
    ctx.save()
    ctx.globalAlpha = p.alpha
    ctx.fillStyle = p.color
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  })
}

// Draw UI
export function drawUI(
  ctx: CanvasRenderingContext2D,
  score: number,
  highScore: number,
  state: GameData['state'],
  config: GameConfig,
  bonusText: GameData['bonusText']
) {
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  
  // Score
  ctx.font = `bold ${Math.min(config.width * 0.15, 60)}px Arial`
  ctx.fillStyle = 'rgba(0,0,0,0.2)'
  ctx.fillText(score.toString(), config.width / 2 + 2, 82)
  ctx.fillStyle = COLORS.scoreText
  ctx.fillText(score.toString(), config.width / 2, 80)
  
  // High score
  if (highScore > 0) {
    ctx.font = `bold ${Math.min(config.width * 0.035, 14)}px Arial`
    ctx.fillStyle = 'rgba(255,255,255,0.5)'
    ctx.fillText(`BEST: ${highScore}`, config.width / 2, 120)
  }
  
  // Bonus text animation
  if (bonusText.alpha > 0) {
    ctx.globalAlpha = bonusText.alpha
    ctx.font = `bold ${Math.min(config.width * 0.08, 32)}px Arial`
    ctx.fillStyle = COLORS.bonusText
    ctx.fillText('+2 PERFECT!', config.width / 2, bonusText.y)
    ctx.globalAlpha = 1
  }
  
  // Instructions
  if (state === 'idle') {
    ctx.font = `bold ${Math.min(config.width * 0.045, 18)}px Arial`
    ctx.fillStyle = 'rgba(255,255,255,0.8)'
    ctx.fillText('HOLD TO STRETCH', config.width / 2, config.height - 100)
    ctx.font = `${Math.min(config.width * 0.035, 14)}px Arial`
    ctx.fillStyle = 'rgba(255,255,255,0.5)'
    ctx.fillText('Release to drop the stick', config.width / 2, config.height - 75)
  }
  
  // Game over
  if (state === 'gameover') {
    ctx.fillStyle = 'rgba(0,0,0,0.6)'
    ctx.fillRect(0, 0, config.width, config.height)
    
    ctx.font = `bold ${Math.min(config.width * 0.1, 40)}px Arial`
    ctx.fillStyle = '#ff4757'
    ctx.fillText('GAME OVER', config.width / 2, config.height / 2 - 20)
    
    ctx.font = `bold ${Math.min(config.width * 0.06, 24)}px Arial`
    ctx.fillStyle = COLORS.scoreText
    ctx.fillText(`SCORE: ${score}`, config.width / 2, config.height / 2 + 30)
    
    ctx.font = `bold ${Math.min(config.width * 0.04, 16)}px Arial`
    ctx.fillStyle = 'rgba(255,255,255,0.8)'
    ctx.fillText('TAP TO RESTART', config.width / 2, config.height / 2 + 80)
  }
}

// Main render function
export function renderGame(ctx: CanvasRenderingContext2D, game: GameData) {
  const { config, state, player, platforms, stick, particles, score, highScore, bonusText, cameraX } = game
  
  ctx.save()
  
  // Draw background (not affected by camera)
  drawBackground(ctx, config)
  
  // Apply camera transform
  ctx.translate(-cameraX, 0)
  
  // Draw platforms
  platforms.forEach(p => drawPlatform(ctx, p, config))
  
  // Draw stick
  drawStick(ctx, stick, config)
  
  // Draw player
  if (state !== 'gameover') {
    drawPlayer(ctx, player, config)
  }
  
  // Draw particles
  drawParticles(ctx, particles)
  
  ctx.restore()
  
  // Draw UI (not affected by camera)
  drawUI(ctx, score, highScore, state, config, bonusText)
}
