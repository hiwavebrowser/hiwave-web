'use client'

import { useEffect, useRef, useState } from 'react'

interface WaveRibbon {
  yRatio: number
  amplitude: number
  frequency: number
  speed: number
  phase: number
  stroke: string
  fillTop: string
  fillBottom: string
  lineWidth: number
}

interface Spark {
  x: number
  yOffset: number
  radius: number
  speed: number
  alpha: number
  ribbonIndex: number
  hue: 'cyan' | 'gold'
}

const RIBBONS: WaveRibbon[] = [
  {
    yRatio: 0.62,
    amplitude: 42,
    frequency: 0.0022,
    speed: 0.00055,
    phase: 0.4,
    stroke: 'rgba(56, 189, 248, 0.28)',
    fillTop: 'rgba(14, 165, 233, 0.14)',
    fillBottom: 'rgba(2, 6, 17, 0)',
    lineWidth: 1.5,
  },
  {
    yRatio: 0.68,
    amplitude: 56,
    frequency: 0.0018,
    speed: 0.0008,
    phase: 1.9,
    stroke: 'rgba(34, 211, 238, 0.45)',
    fillTop: 'rgba(34, 211, 238, 0.15)',
    fillBottom: 'rgba(2, 6, 17, 0)',
    lineWidth: 2,
  },
  {
    yRatio: 0.75,
    amplitude: 38,
    frequency: 0.0027,
    speed: 0.0011,
    phase: 3.1,
    stroke: 'rgba(125, 211, 252, 0.58)',
    fillTop: 'rgba(56, 189, 248, 0.16)',
    fillBottom: 'rgba(2, 6, 17, 0.2)',
    lineWidth: 2.2,
  },
  {
    yRatio: 0.82,
    amplitude: 28,
    frequency: 0.0033,
    speed: 0.0009,
    phase: 4.7,
    stroke: 'rgba(251, 191, 36, 0.26)',
    fillTop: 'rgba(14, 165, 233, 0.09)',
    fillBottom: 'rgba(2, 6, 17, 0.45)',
    lineWidth: 1.25,
  },
]

export function ScrollProgressFallback() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (CSS.supports('animation-timeline', 'scroll()')) return

    let rafId = 0
    const update = () => {
      rafId = 0
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4))
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div className="scroll-progress-bar" />
    </div>
  )
}

export function WaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    if (mq.matches) setPaused(true)
    const handler = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches)
      if (e.matches) setPaused(true)
    }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let animationId = 0
    let time = 1800
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 }

    const sparks: Spark[] = Array.from({ length: 42 }, (_, idx) => ({
      x: (idx / 42) * 1.15 - 0.05,
      yOffset: ((idx * 37) % 36) - 18,
      radius: 1.1 + ((idx * 17) % 22) / 10,
      speed: 0.000045 + ((idx * 13) % 10) * 0.000008,
      alpha: 0.35 + ((idx * 23) % 50) / 100,
      ribbonIndex: idx % RIBBONS.length,
      hue: idx % 7 === 0 ? 'gold' : 'cyan',
    }))

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const waveY = (x: number, r: WaveRibbon, t: number, px: number, py: number) => {
      const base = height * r.yRatio
      const dx = x / Math.max(width, 1) - px
      const pointerBoost = Math.exp(-dx * dx * 8) * (py - 0.5) * -32
      return (
        base +
        Math.sin(x * r.frequency + t * r.speed + r.phase) * r.amplitude +
        Math.cos(x * r.frequency * 0.55 - t * r.speed * 0.7 + r.phase) * (r.amplitude * 0.45) +
        pointerBoost
      )
    }

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height)

      // Smooth pointer interpolation
      pointer.x += (pointer.targetX - pointer.x) * 0.05
      pointer.y += (pointer.targetY - pointer.y) * 0.05

      // Deep luminous horizon aura
      const aura = ctx.createRadialGradient(
        width * pointer.x,
        height * 0.42,
        20,
        width * 0.5,
        height * 0.58,
        Math.max(width, height) * 0.72
      )
      aura.addColorStop(0, 'rgba(34, 211, 238, 0.16)')
      aura.addColorStop(0.42, 'rgba(14, 165, 233, 0.07)')
      aura.addColorStop(1, 'rgba(2, 6, 17, 0)')
      ctx.fillStyle = aura
      ctx.fillRect(0, 0, width, height)

      const step = Math.max(8, Math.floor(width / 110))

      for (const ribbon of RIBBONS) {
        ctx.beginPath()
        let firstY = 0
        for (let x = -step; x <= width + step; x += step) {
          const y = waveY(x, ribbon, t, pointer.x, pointer.y)
          if (x === -step) {
            firstY = y
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }

        // Glow stroke on crest
        ctx.strokeStyle = ribbon.stroke
        ctx.lineWidth = ribbon.lineWidth
        ctx.stroke()

        // Fill translucent body below wave
        ctx.lineTo(width + step, height)
        ctx.lineTo(-step, height)
        ctx.lineTo(-step, firstY)
        ctx.closePath()

        const grad = ctx.createLinearGradient(0, height * (ribbon.yRatio - 0.12), 0, height)
        grad.addColorStop(0, ribbon.fillTop)
        grad.addColorStop(1, ribbon.fillBottom)
        ctx.fillStyle = grad
        ctx.fill()
      }

      // Bioluminescent crest sparks
      for (const s of sparks) {
        if (!paused) {
          s.x += s.speed * 16
          if (s.x > 1.08) s.x = -0.06
        }
        const px = s.x * width
        const ribbon = RIBBONS[s.ribbonIndex]
        const py = waveY(px, ribbon, t, pointer.x, pointer.y) + s.yOffset

        ctx.beginPath()
        ctx.arc(px, py, s.radius, 0, Math.PI * 2)
        ctx.fillStyle =
          s.hue === 'gold'
            ? `rgba(251, 191, 36, ${s.alpha})`
            : `rgba(125, 211, 252, ${s.alpha})`
        ctx.fill()
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      pointer.targetX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
      pointer.targetY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height))
    }

    resize()
    drawFrame(time)

    const onResize = () => {
      resize()
      drawFrame(time)
    }

    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    if (!paused) {
      let last = performance.now()
      const tick = (now: number) => {
        const dt = Math.min(48, now - last)
        last = now
        time += dt
        drawFrame(time)
        animationId = window.requestAnimationFrame(tick)
      }
      animationId = window.requestAnimationFrame(tick)
    }

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [paused])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
      <div className="absolute top-20 right-5 sm:top-24 sm:right-8 z-20">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-2 rounded-full border border-slate-500/40 bg-slate-950/75 px-3.5 py-2 text-xs font-mono text-slate-200 backdrop-blur-md transition-colors hover:border-sky-400/70 hover:text-white"
        >
          <span
            aria-hidden="true"
            className={`inline-block h-2 w-2 rounded-full ${
              paused ? 'bg-slate-400' : 'bg-cyan-400 motion-beacon'
            }`}
          />
          {paused
            ? reducedMotion
              ? 'Play wave'
              : 'Play wave'
            : 'Pause wave'}
        </button>
      </div>
    </>
  )
}
