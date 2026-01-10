import { useCallback, useEffect, useRef, useState } from 'react'
import {
  type GameData,
  type GameState,
  createGameConfig,
  generatePlatform,
  createStartPlatform,
  updateParticles,
  createFallParticles,
  createBonusParticles,
  renderGame,
  playGrowSound,
  playDropSound,
  playWalkSound,
  playSuccessSound,
  playBonusSound,
  playFallSound,
  initAudio,
} from '@/lib/game'

// Flutter Bridge type definition
declare global {
  interface Window {
    FlutterBridge?: {
      postMessage: (message: string) => void
    }
  }
}

const STORAGE_KEY = 'stick-hero-highscore'

function loadHighScore(): number {
  try {
    return parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10)
  } catch {
    return 0
  }
}

function saveHighScore(score: number) {
  try {
    localStorage.setItem(STORAGE_KEY, score.toString())
  } catch {
    // Storage not available
  }
}

export function useGame(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const [dimensions, setDimensions] = useState({ width: 360, height: 640 })
  const gameRef = useRef<GameData | null>(null)
  const animationRef = useRef<number | null>(null)
  const lastTimeRef = useRef<number>(0)
  
  // Initialize game state
  const initGame = useCallback((width: number, height: number): GameData => {
    const config = createGameConfig(width, height)
    
    // Initial platform
    const startPlatform = createStartPlatform(config)
    
    // First target platform
    const gap = config.minGap + Math.random() * (config.maxGap - config.minGap)
    const nextPlatform = generatePlatform(startPlatform.x + startPlatform.width + gap, config, 0)
    
    return {
      state: 'idle',
      config,
      platforms: [startPlatform, nextPlatform],
      player: {
        x: startPlatform.x + startPlatform.width - config.playerWidth / 2 - 5,
        y: config.groundY,
        angle: 0,
        fallSpeed: 0,
      },
      stick: {
        x: startPlatform.x + startPlatform.width,
        length: 0,
        angle: 0,
        targetAngle: 0,
      },
      particles: [],
      score: 0,
      highScore: loadHighScore(),
      cameraX: 0,
      targetCameraX: 0,
      bonusText: { y: 0, alpha: 0 },
      walkSoundTimer: 0,
    }
  }, [])
  
  // Handle pointer down
  const handlePointerDown = useCallback(() => {
    if (!gameRef.current) return
    const game = gameRef.current
    
    initAudio()
    
    if (game.state === 'gameover') {
      const { width, height } = game.config
      gameRef.current = initGame(width, height)
      return
    }
    
    if (game.state === 'idle') {
      game.state = 'growing'
    }
  }, [initGame])
  
  // Handle pointer up
  const handlePointerUp = useCallback(() => {
    if (!gameRef.current) return
    const game = gameRef.current
    
    if (game.state === 'growing' && game.stick.length > 0) {
      game.state = 'falling'
      game.stick.targetAngle = Math.PI / 2
      playDropSound()
    }
  }, [])
  
  // Main game loop
  const gameLoop = useCallback((timestamp: number) => {
    if (!gameRef.current || !canvasRef.current) {
      animationRef.current = requestAnimationFrame(gameLoop)
      return
    }
    
    const ctx = canvasRef.current.getContext('2d')
    if (!ctx) {
      animationRef.current = requestAnimationFrame(gameLoop)
      return
    }
    
    const deltaTime = lastTimeRef.current ? timestamp - lastTimeRef.current : 16.67
    lastTimeRef.current = timestamp
    const dt = deltaTime / 16.67
    
    const game = gameRef.current
    const { config, player, stick, platforms } = game
    
    // Update based on state
    switch (game.state as GameState) {
      case 'growing':
        stick.length += config.stickGrowSpeed * dt
        if (Math.random() > 0.7) playGrowSound()
        break
        
      case 'falling':
        stick.angle += config.stickFallSpeed * (Math.PI / 180) * dt
        if (stick.angle >= Math.PI / 2) {
          stick.angle = Math.PI / 2
          game.state = 'walking'
          
          // Check where stick lands
          const stickEnd = stick.x + stick.length
          const nextPlatform = platforms[1]
          
          if (stickEnd >= nextPlatform.x && stickEnd <= nextPlatform.x + nextPlatform.width) {
            // Success! Check for sweet spot
            const spotLeft = nextPlatform.sweetSpotX - config.sweetSpotWidth / 2
            const spotRight = nextPlatform.sweetSpotX + config.sweetSpotWidth / 2
            
            if (nextPlatform.hasSweetSpot && stickEnd >= spotLeft && stickEnd <= spotRight) {
              game.hitSweetSpot = true
            } else {
              game.hitSweetSpot = false
            }
            game.stickSuccess = true
          } else {
            game.stickSuccess = false
          }
        }
        break
        
      case 'walking': {
        const stickEndX = stick.x + stick.length
        const targetX = game.stickSuccess 
          ? platforms[1].x + platforms[1].width - config.playerWidth / 2 - 5
          : stickEndX + config.playerWidth
        
        // Move player
        if (player.x < targetX) {
          player.x += config.walkSpeed * dt
          
          // Walk sound
          game.walkSoundTimer += dt
          if (game.walkSoundTimer > 8) {
            game.walkSoundTimer = 0
            playWalkSound()
          }
          
          // Check if player walked past stick end (falling)
          if (!game.stickSuccess && player.x >= stickEndX) {
            game.state = 'dying'
            player.fallSpeed = 0
            playFallSound()
          }
        } else {
          // Reached destination
          if (game.stickSuccess) {
            game.state = 'transitioning'
            
            // Award points
            if (game.hitSweetSpot) {
              game.score += 2
              game.bonusText = { y: config.groundY - 100, alpha: 1 }
              game.particles = [...game.particles, ...createBonusParticles(player.x, config.groundY - 50)]
              playBonusSound()
            } else {
              game.score += 1
              playSuccessSound()
            }
            
            // Update high score
            if (game.score > game.highScore) {
              game.highScore = game.score
              saveHighScore(game.score)
            }
            
            // Set camera target
            game.targetCameraX = platforms[1].x - 20
          }
        }
        break
      }
        
      case 'transitioning':
        // Move camera
        game.cameraX += (game.targetCameraX - game.cameraX) * 0.1 * dt
        
        if (Math.abs(game.cameraX - game.targetCameraX) < 1) {
          game.cameraX = game.targetCameraX
          
          // Generate new platform
          const currentPlatform = platforms[1]
          const gap = config.minGap + Math.random() * (config.maxGap - config.minGap)
          const newPlatform = generatePlatform(
            currentPlatform.x + currentPlatform.width + gap,
            config,
            game.score
          )
          
          // Shift platforms
          game.platforms = [currentPlatform, newPlatform]
          
          // Reset stick
          game.stick = {
            x: currentPlatform.x + currentPlatform.width,
            length: 0,
            angle: 0,
            targetAngle: 0,
          }
          
          // Reset player position relative to new platform
          game.player.x = currentPlatform.x + currentPlatform.width - config.playerWidth / 2 - 5
          
          game.state = 'idle'
        }
        break
        
      case 'dying':
        // Player falls and rotates
        player.fallSpeed += 0.5 * dt
        player.y += player.fallSpeed * dt
        player.angle += 0.1 * dt
        
        // Also drop the stick
        if (stick.angle < Math.PI) {
          stick.angle += config.stickFallSpeed * 2 * (Math.PI / 180) * dt
        }
        
        if (player.y > config.height + 100) {
          game.state = 'gameover'
          game.particles = createFallParticles(player.x, config.groundY)

          // Notify Flutter app about game end
          if (window.FlutterBridge) {
            window.FlutterBridge.postMessage(JSON.stringify({
              event: 'gameEnd',
              score: game.score,
              highScore: game.highScore
            }))
          }
        }
        break
    }
    
    // Update bonus text animation
    if (game.bonusText.alpha > 0) {
      game.bonusText.y -= 1 * dt
      game.bonusText.alpha -= 0.02 * dt
    }
    
    // Update particles
    game.particles = updateParticles(game.particles, dt)
    
    // Render
    renderGame(ctx, game)
    
    // Continue loop
    animationRef.current = requestAnimationFrame(gameLoop)
  }, [canvasRef])
  
  // Handle resize
  useEffect(() => {
    const updateDimensions = () => {
      const width = Math.min(window.innerWidth, 400)
      const height = Math.min(window.innerHeight, 700)
      setDimensions({ width, height })
    }
    
    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    return () => window.removeEventListener('resize', updateDimensions)
  }, [])
  
  // Initialize game
  useEffect(() => {
    gameRef.current = initGame(dimensions.width, dimensions.height)
  }, [dimensions, initGame])
  
  // Start game loop
  useEffect(() => {
    animationRef.current = requestAnimationFrame(gameLoop)
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [gameLoop])
  
  return {
    dimensions,
    handlePointerDown,
    handlePointerUp,
  }
}
