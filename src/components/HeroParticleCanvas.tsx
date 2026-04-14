import { useLayoutEffect, useRef } from 'react'

const PARTICLE_COUNT = 56
const SEED = 42_001

function mulberry32(seed: number) {
  return function next() {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function drawStaticParticles(canvas: HTMLCanvasElement) {
  const parent = canvas.parentElement
  if (!parent) return

  const w = parent.clientWidth
  const h = parent.clientHeight
  if (w === 0 || h === 0) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.floor(w * dpr)
  canvas.height = Math.floor(h * dpr)
  canvas.style.width = `${w}px`
  canvas.style.height = `${h}px`

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)

  const rand = mulberry32(SEED)
  const points: { x: number; y: number }[] = []
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    points.push({ x: rand() * w, y: rand() * h })
  }

  const maxDist = Math.min(w, h) * 0.09
  const isDark = document.documentElement.classList.contains('dark')
  ctx.strokeStyle = isDark
    ? 'rgba(148, 163, 184, 0.22)'
    : 'rgba(100, 116, 139, 0.18)'
  ctx.lineWidth = 1

  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x
      const dy = points[i].y - points[j].y
      const d = Math.hypot(dx, dy)
      if (d < maxDist) {
        ctx.beginPath()
        ctx.moveTo(points[i].x, points[i].y)
        ctx.lineTo(points[j].x, points[j].y)
        ctx.stroke()
      }
    }
  }

  ctx.fillStyle = isDark ? 'rgba(203, 213, 225, 0.45)' : 'rgba(100, 116, 139, 0.4)'
  for (const p of points) {
    ctx.beginPath()
    ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2)
    ctx.fill()
  }
}

export type HeroParticleCanvasProps = {
  className?: string
}

export function HeroParticleCanvas({ className }: HeroParticleCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null)

  useLayoutEffect(() => {
    const canvas = ref.current
    if (!canvas) return

    const parent = canvas.parentElement
    if (!parent) return

    const run = () => drawStaticParticles(canvas)

    run()

    const ro = new ResizeObserver(run)
    ro.observe(parent)
    window.addEventListener('themechange', run)

    return () => {
      ro.disconnect()
      window.removeEventListener('themechange', run)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      className={className}
      aria-hidden
    />
  )
}
