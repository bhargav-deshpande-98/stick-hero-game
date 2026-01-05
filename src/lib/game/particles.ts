import type { Particle } from './types'
import { COLORS } from './constants'

// Create fall particles
export function createFallParticles(x: number, y: number): Particle[] {
  const particles: Particle[] = []
  
  for (let i = 0; i < 12; i++) {
    const angle = Math.random() * Math.PI * 2
    const speed = 2 + Math.random() * 4
    
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      radius: 2 + Math.random() * 3,
      alpha: 1,
      color: COLORS.player,
    })
  }
  
  return particles
}

// Create bonus particles
export function createBonusParticles(x: number, y: number): Particle[] {
  const particles: Particle[] = []
  
  for (let i = 0; i < 15; i++) {
    const angle = (Math.PI * 2 * i) / 15
    const speed = 3 + Math.random() * 3
    
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      radius: 2 + Math.random() * 2,
      alpha: 1,
      color: COLORS.sweetSpot,
    })
  }
  
  return particles
}

// Update particles
export function updateParticles(particles: Particle[], dt: number): Particle[] {
  return particles
    .map(p => ({
      ...p,
      x: p.x + p.vx * dt,
      y: p.y + p.vy * dt,
      vy: p.vy + 0.2 * dt,
      alpha: p.alpha - 0.02 * dt,
    }))
    .filter(p => p.alpha > 0)
}
