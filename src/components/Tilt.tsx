import type { PointerEvent, ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useReduced } from '../lib/useMediaQuery'

/** Tilts its content in 3D toward a mouse pointer. */
export default function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReduced()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 200, damping: 18 })
  const rotateY = useSpring(ry, { stiffness: 200, damping: 18 })

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 18)
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -18)
  }
  const reset = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <div onPointerMove={move} onPointerLeave={reset} className={className} style={{ perspective: 900 }}>
      <motion.div style={{ rotateX, rotateY }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  )
}
