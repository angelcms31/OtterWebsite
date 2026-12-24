import { useRef } from 'react'
import { motion, useAnimationFrame, useInView, useMotionValue, useScroll, useTransform, useVelocity } from 'motion/react'
import { useReduced } from '../lib/useMediaQuery'

type Props = { words: string[]; direction?: 1 | -1 }

/** Endless strip. Scrolling faster speeds it up and scrolling up reverses it. */
export default function Marquee({ words, direction = 1 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReduced()
  const visible = useInView(ref)
  const velocity = useVelocity(useScroll().scrollY)
  const heading = useRef(1)
  const offset = useMotionValue(0)
  const x = useTransform(offset, (v) => `${v}%`)

  useAnimationFrame((_, delta) => {
    if (reduced || !visible) return
    const v = velocity.get()
    if (Math.abs(v) > 40) heading.current = Math.sign(v)
    const speed = 1.4 + Math.min(Math.abs(v) / 260, 9)
    const next = offset.get() - (direction * heading.current * speed * Math.min(delta, 50)) / 1000
    offset.set((((next % 25) + 25) % 25) - 25)
  })

  const copy = Array.from({ length: Math.ceil(8 / words.length) }, () => words).flat()

  return (
    <div ref={ref} className="overflow-hidden border-y border-pale/15 bg-royal py-4">
      <p className="sr-only">{words.join(', ')}</p>
      <motion.div aria-hidden style={{ x }} className="flex w-max will-change-transform">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className="flex shrink-0">
            {copy.map((word, i) => (
              <span key={i} className="flex items-center whitespace-nowrap pt-1 font-display text-xl font-semibold sm:text-2xl">
                <span className="px-6">{word}</span>✦
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
