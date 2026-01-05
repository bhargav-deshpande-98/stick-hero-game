// Web Audio API sound effects

let audioContext: AudioContext | null = null

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
  }
  return audioContext
}

export function playSound(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume: number = 0.3
) {
  try {
    const ctx = getAudioContext()
    
    if (ctx.state === 'suspended') {
      ctx.resume()
    }
    
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()
    
    oscillator.type = type
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)
    
    gainNode.gain.setValueAtTime(volume, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)
    
    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)
    
    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + duration)
  } catch {
    // Audio not available
  }
}

export function playGrowSound() {
  playSound(200 + Math.random() * 100, 0.05, 'square', 0.1)
}

export function playDropSound() {
  playSound(150, 0.2, 'sine', 0.2)
}

export function playWalkSound() {
  playSound(100, 0.05, 'square', 0.1)
}

export function playSuccessSound() {
  playSound(523, 0.1, 'sine', 0.2)
  setTimeout(() => playSound(659, 0.1, 'sine', 0.2), 100)
  setTimeout(() => playSound(784, 0.15, 'sine', 0.2), 200)
}

export function playBonusSound() {
  playSound(784, 0.1, 'sine', 0.3)
  setTimeout(() => playSound(988, 0.1, 'sine', 0.3), 80)
  setTimeout(() => playSound(1175, 0.15, 'sine', 0.3), 160)
}

export function playFallSound() {
  playSound(400, 0.1, 'sine', 0.2)
  setTimeout(() => playSound(300, 0.15, 'sine', 0.2), 100)
  setTimeout(() => playSound(200, 0.2, 'sine', 0.15), 200)
  setTimeout(() => playSound(100, 0.3, 'sine', 0.1), 300)
}

// Resume audio context on user interaction
export function initAudio() {
  try {
    const ctx = getAudioContext()
    if (ctx.state === 'suspended') {
      ctx.resume()
    }
  } catch {
    // Audio not available
  }
}
