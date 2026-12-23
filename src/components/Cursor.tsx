import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useMediaQuery } from '../lib/useMediaQuery'

export default function Cursor() {
  const desktop = useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  return desktop ? <Ring /> : null
}

function Ring() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 700, damping: 45 })
  const sy = useSpring(y, { stiffness: 700, damping: 45 })
  const [big, setBig] = useState(false)

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX - 14)
      y.set(e.clientY - 14)
      const over = e.target instanceof Element ? e.target.closest('a, button, [data-cursor]') : null
      setBig(!!over && !over.hasAttribute('data-cursor-quiet'))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  return (
    <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[90] h-7 w-7">
      <motion.div
        animate={{ scale: big ? 1.9 : 1 }}
        transition={{ type: 'spring', stiffness: 350, damping: 22 }}
        className="h-full w-full rounded-full border border-ice shadow-glow"
      />
    </motion.div>
  )
}
