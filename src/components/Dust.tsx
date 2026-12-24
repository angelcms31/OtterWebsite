import { useEffect, useRef } from 'react'

/** Slow dust drifting upward through the stage light. Stops while off screen. */
export default function Dust({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let w = 0
    let h = 0
    let frame = 0
    let last = 0
    const lite = window.matchMedia('(max-width: 767px), (hover: none)').matches
    const dots = Array.from({ length: lite ? 22 : 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.6,
      v: 0.01 + Math.random() * 0.025,
      phase: Math.random() * Math.PI * 2,
    }))

    const resize = () => {
      const dpr = lite ? 1 : Math.min(window.devicePixelRatio, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = (t: number) => {
      frame = requestAnimationFrame(draw)
      if (lite && t - last < 30) return // About 30 frames a second is plenty for slow dust.
      const dt = Math.min((t - last) / 1000, 0.05)
      last = t
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#cfe0ff'
      for (const d of dots) {
        d.y -= d.v * dt
        if (d.y < 0) d.y = 1
        // The cone is narrow at the bottom and wide at the top.
        const spread = 0.36 + (1 - d.y) * 0.64
        const x = 0.5 + (d.x - 0.5) * spread + Math.sin(t / 2600 + d.phase) * 0.012
        ctx.globalAlpha = Math.min(d.y, 0.75) * (0.55 + 0.35 * Math.sin(t / 1100 + d.phase))
        ctx.beginPath()
        ctx.arc(x * w, d.y * h, d.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame)
      if (e.isIntersecting) frame = requestAnimationFrame(draw)
    })
    io.observe(canvas)
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  return <canvas ref={ref} aria-hidden className={className} />
}
