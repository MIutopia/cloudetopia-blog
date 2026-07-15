'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number; y: number
  vx: number; vy: number
  size: number
  baseAlpha: number
  color: [number, number, number]
  pulse: number; pulseSpeed: number
}

/* EVA 明日香配色 (RGB) */
const COLORS: [number, number, number][] = [
  [218, 41, 28],   /* crimson */
  [255, 109, 0],   /* flame */
  [255, 171, 0],   /* gold */
  [233, 30, 140],  /* magenta */
  [255, 255, 255], /* white */
]

interface Props {
  /** 粒子密度，1 为基准 */
  density?: number
  /** 鼠标交互半径（px） */
  mouseRadius?: number
  /** 粒子间连线的最大距离（px） */
  linkDistance?: number
}

export default function ParticleField({
  density = 1,
  mouseRadius = 160,
  linkDistance = 130,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let w = 0, h = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles: Particle[] = []

    /* 鼠标状态 */
    const mouse = { x: -1000, y: -1000, active: false, down: false }
    let dragged: Particle | null = null        // 当前被抓住拖动的粒子
    const lastMouse = { x: -1000, y: -1000 }

    /* 抓取粒子的判定半径（相对粒子自身大小） */
    const GRAB_PAD = 14

    /* 是否暗色主题（决定粒子亮度/连线颜色） */
    const isDark = () =>
      document.documentElement.classList.contains('dark') ||
      !document.documentElement.classList.contains('light')

    /* 尊重「减少动态效果」的系统偏好 */
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const COUNT = Math.round(
      Math.min(90, (window.innerWidth * window.innerHeight) / 16000) * density
    )

    function resize() {
      w = window.innerWidth
      h = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas!.width = w * dpr
      canvas!.height = h * dpr
      canvas!.style.width = w + 'px'
      canvas!.style.height = h + 'px'
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function makeParticle(): Particle {
      const c = COLORS[Math.floor(Math.random() * COLORS.length)]
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: 1.2 + Math.random() * 2.4,
        baseAlpha: 0.25 + Math.random() * 0.45,
        color: c,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.01 + Math.random() * 0.02,
      }
    }

    function init() {
      particles = Array.from({ length: COUNT }, makeParticle)
    }

    /* 找到离 (mx,my) 最近、且在抓取范围内的粒子 */
    function pickParticle(mx: number, my: number): Particle | null {
      let best: Particle | null = null
      let bestD = Infinity
      for (const p of particles) {
        const dx = p.x - mx
        const dy = p.y - my
        const dSq = dx * dx + dy * dy
        const r = p.size + GRAB_PAD
        if (dSq < r * r && dSq < bestD) {
          bestD = dSq
          best = p
        }
      }
      return best
    }

    function draw() {
      const dark = isDark()
      ctx!.clearRect(0, 0, w, h)

      const linkSq = linkDistance * linkDistance
      const mrSq = mouseRadius * mouseRadius

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.pulse += p.pulseSpeed

        const isDragged = p === dragged

        /* 被抓住的粒子：直接吸附到光标，忽略物理 */
        if (isDragged) {
          p.x = mouse.x
          p.y = mouse.y
        } else {
          /* 基础漂浮 + 轻微湍流 */
          p.x += p.vx
          p.y += p.vy

          /* ── 鼠标引力：附近粒子被吸向光标 ── */
          if (mouse.active) {
            const dx = mouse.x - p.x
            const dy = mouse.y - p.y
            const dSq = dx * dx + dy * dy
            if (dSq < mrSq && dSq > 0.01) {
              const d = Math.sqrt(dSq)
              const force = (1 - d / mouseRadius) * 0.06
              p.vx += (dx / d) * force
              p.vy += (dy / d) * force
              /* 阻尼，让粒子在光标附近稳定聚拢而不是来回乱飞 */
              p.vx *= 0.94
              p.vy *= 0.94
            }
          }

          /* 边界回弹 */
          if (p.x < 0) { p.x = 0; p.vx *= -1 }
          else if (p.x > w) { p.x = w; p.vx *= -1 }
          if (p.y < 0) { p.y = 0; p.vy *= -1 }
          else if (p.y > h) { p.y = h; p.vy *= -1 }
        }

        /* ── 粒子间连线（星座网络）── */
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dSq = dx * dx + dy * dy
          if (dSq < linkSq) {
            const t = 1 - dSq / linkSq
            const a = t * (dark ? 0.22 : 0.16)
            ctx!.strokeStyle = dark
              ? `rgba(255,255,255,${a})`
              : `rgba(90,90,110,${a})`
            ctx!.lineWidth = 0.6
            ctx!.beginPath()
            ctx!.moveTo(p.x, p.y)
            ctx!.lineTo(q.x, q.y)
            ctx!.stroke()
          }
        }

        /* ── 鼠标连线：附近粒子连到光标，越近越亮（引力关系可视化）── */
        let activated = 0
        if (mouse.active && !isDragged) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dSq = dx * dx + dy * dy
          if (dSq < mrSq) {
            const t = 1 - Math.sqrt(dSq) / mouseRadius
            activated = t
            ctx!.strokeStyle = `rgba(218,41,28,${t * 0.5})`
            ctx!.lineWidth = 0.8
            ctx!.beginPath()
            ctx!.moveTo(p.x, p.y)
            ctx!.lineTo(mouse.x, mouse.y)
            ctx!.stroke()
          }
        }

        /* ── 绘制粒子 ── */
        const [r, g, b] = p.color
        const pulseGlow = 0.75 + 0.25 * Math.sin(p.pulse)
        const dragBoost = isDragged ? 1.6 : 1
        const alpha =
          (p.baseAlpha * pulseGlow + activated * 0.5) * (dark ? 1 : 0.85) *
          (isDragged ? 1.3 : 1)
        const size = p.size * (1 + activated * 0.8) * dragBoost

        /* 光晕 */
        const grad = ctx!.createRadialGradient(
          p.x, p.y, 0, p.x, p.y, size * 4
        )
        grad.addColorStop(0, `rgba(${r},${g},${b},${alpha * 0.5})`)
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`)
        ctx!.fillStyle = grad
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, size * 4, 0, Math.PI * 2)
        ctx!.fill()

        /* 核心 */
        ctx!.fillStyle = `rgba(${r},${g},${b},${Math.min(alpha * 1.2, 1)})`
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, size, 0, Math.PI * 2)
        ctx!.fill()
      }

      /* ── 鼠标光晕 ── */
      if (mouse.active) {
        const mg = ctx!.createRadialGradient(
          mouse.x, mouse.y, 0, mouse.x, mouse.y, mouseRadius * 0.9
        )
        mg.addColorStop(0, 'rgba(218,41,28,0.10)')
        mg.addColorStop(0.5, 'rgba(255,109,0,0.04)')
        mg.addColorStop(1, 'rgba(218,41,28,0)')
        ctx!.fillStyle = mg
        ctx!.beginPath()
        ctx!.arc(mouse.x, mouse.y, mouseRadius * 0.9, 0, Math.PI * 2)
        ctx!.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    /* ── 事件 ── */
    /* 把视口坐标(clientX/Y)换算成 canvas 逻辑坐标，
       自动抵消 Header 偏移、页面滚动、以及任何父级缩放 */
    function toLocal(clientX: number, clientY: number) {
      const rect = canvas!.getBoundingClientRect()
      const sx = w / rect.width
      const sy = h / rect.height
      return {
        x: (clientX - rect.left) * sx,
        y: (clientY - rect.top) * sy,
      }
    }

    const isInteractive = (t: EventTarget | null) =>
      t instanceof HTMLElement &&
      !!t.closest('input, button, a, [role="button"], textarea, select')

    function onMove(e: MouseEvent) {
      mouse.active = true
      const p = toLocal(e.clientX, e.clientY)
      if (dragged) {
        /* 拖动中：用位移差给出速度，松手时形成"抛出"效果 */
        dragged.vx = p.x - lastMouse.x
        dragged.vy = p.y - lastMouse.y
      }
      mouse.x = p.x
      mouse.y = p.y
      lastMouse.x = p.x
      lastMouse.y = p.y
    }
    function onDown(e: MouseEvent) {
      if (isInteractive(e.target)) return  // 不抢 UI 元素的点击
      mouse.active = true
      mouse.down = true
      const p = toLocal(e.clientX, e.clientY)
      mouse.x = p.x
      mouse.y = p.y
      lastMouse.x = p.x
      lastMouse.y = p.y
      const hit = pickParticle(p.x, p.y)
      dragged = hit
      if (hit) document.body.style.cursor = 'grabbing'
    }
    function onUp() {
      mouse.down = false
      dragged = null
      document.body.style.cursor = ''
    }
    function onLeave() {
      if (!dragged) mouse.active = false
    }
    function onTouch(e: TouchEvent) {
      if (e.touches.length === 0) return
      mouse.active = true
      const p = toLocal(e.touches[0].clientX, e.touches[0].clientY)
      if (dragged) {
        dragged.vx = p.x - lastMouse.x
        dragged.vy = p.y - lastMouse.y
      }
      mouse.x = p.x
      mouse.y = p.y
      lastMouse.x = p.x
      lastMouse.y = p.y
    }
    function onTouchStart(e: TouchEvent) {
      if (e.touches.length === 0) return
      if (isInteractive(e.target)) return
      mouse.active = true
      mouse.down = true
      const p = toLocal(e.touches[0].clientX, e.touches[0].clientY)
      mouse.x = p.x
      mouse.y = p.y
      lastMouse.x = p.x
      lastMouse.y = p.y
      dragged = pickParticle(p.x, p.y)
    }
    function onTouchEnd() {
      mouse.down = false
      dragged = null
      document.body.style.cursor = ''
    }

    resize()
    init()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('mouseout', onLeave)
    window.addEventListener('touchmove', onTouch, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd)

    if (prefersReduced) {
      draw()
      cancelAnimationFrame(animId)
    } else {
      draw()
    }

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('mouseout', onLeave)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
      document.body.style.cursor = ''
    }
  }, [density, mouseRadius, linkDistance])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    />
  )
}
