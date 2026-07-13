'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number; y: number
  vx: number; vy: number
  size: number; alpha: number
  color: string; life: number; maxLife: number
  pulse: number; pulseSpeed: number
}

const COLORS = [
  'rgba(218, 41, 28',   /* crimson */
  'rgba(255, 109, 0',   /* flame */
  'rgba(255, 171, 0',   /* gold */
  'rgba(255, 255, 255', /* white */
  'rgba(233, 30, 140',  /* magenta */
]

export default function ParticleField({ density = 1 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let w = 0, h = 0
    let particles: Particle[] = []

    const MAX = Math.round(70 * density)
    const SPAWN_RATE = 0.12 * density

    function resize() {
      w = canvas!.width = window.innerWidth
      h = canvas!.height = window.innerHeight
    }

    function spawn(): Particle {
      const ci = Math.floor(Math.random() * COLORS.length)
      return {
        x: Math.random() * w,
        y: h + 20,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(0.4 + Math.random() * 0.8),
        size: 2 + Math.random() * 4,
        alpha: 0.3 + Math.random() * 0.5,
        color: COLORS[ci],
        life: 0,
        maxLife: 500 + Math.random() * 800,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.02,
      }
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h)

      // Spawn
      if (particles.length < MAX && Math.random() < SPAWN_RATE) {
        particles.push(spawn())
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.life++
        p.pulse += p.pulseSpeed

        if (p.life > p.maxLife) { particles.splice(i, 1); continue }

        p.x += p.vx + Math.sin(p.life * 0.01) * 0.2
        p.y += p.vy

        const fadeIn = Math.min(p.life / 80, 1)
        const fadeOut = p.life > p.maxLife - 120
          ? (p.maxLife - p.life) / 120 : 1
        const pulseGlow = 0.7 + 0.3 * Math.sin(p.pulse)
        const finalAlpha = p.alpha * fadeIn * fadeOut * pulseGlow

        // Glow halo
        const grad = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4)
        grad.addColorStop(0, `${p.color}, ${finalAlpha * 0.6})`)
        grad.addColorStop(0.5, `${p.color}, ${finalAlpha * 0.15})`)
        grad.addColorStop(1, `${p.color}, 0)`)

        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2)
        ctx!.fillStyle = grad
        ctx!.fill()

        // Core particle
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx!.fillStyle = `${p.color}, ${finalAlpha * 0.9})`
        ctx!.fill()

        // Bright center
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.size * 0.4, 0, Math.PI * 2)
        ctx!.fillStyle = `rgba(255, 255, 255, ${finalAlpha * 0.8})`
        ctx!.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [density])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    />
  )
}
