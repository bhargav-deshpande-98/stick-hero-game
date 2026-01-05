import { useRef, useEffect, useCallback } from 'react'
import { useGame } from '@/hooks/useGame'

export function Game() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { dimensions, handlePointerDown, handlePointerUp } = useGame(canvasRef)
  
  // Handle keyboard events
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        handlePointerDown()
      }
    }
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        handlePointerUp()
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [handlePointerDown, handlePointerUp])
  
  // Prevent default touch behaviors
  useEffect(() => {
    const preventDefault = (e: TouchEvent) => {
      e.preventDefault()
    }
    
    document.addEventListener('touchstart', preventDefault, { passive: false })
    document.addEventListener('touchmove', preventDefault, { passive: false })
    
    return () => {
      document.removeEventListener('touchstart', preventDefault)
      document.removeEventListener('touchmove', preventDefault)
    }
  }, [])
  
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault()
    handlePointerDown()
  }, [handlePointerDown])
  
  const onTouchEnd = useCallback((e: React.TouchEvent) => {
    e.preventDefault()
    handlePointerUp()
  }, [handlePointerUp])
  
  return (
    <div className="game-container w-full h-full flex items-center justify-center">
      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
        className="game-canvas touch-none select-none rounded-lg shadow-2xl cursor-pointer"
        onMouseDown={handlePointerDown}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        style={{
          maxWidth: '100%',
          maxHeight: '100%',
          touchAction: 'none',
        }}
      />
    </div>
  )
}

export default Game
