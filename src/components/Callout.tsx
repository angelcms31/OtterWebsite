import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { useReduced } from '../lib/useMediaQuery'

type Props = { side: 'left' | 'right'; index: number; label?: string; children: ReactNode }

/** A label joined to the image beside it by a line that draws outward from the image. */
export default function Callout({ side, index, label, children }: Props) {
  const reduced = useReduced()
  const delay = 0.15 + index * 0.09
  const draw = reduced ? {} : { initial: { pathLength: 0, opacity: 0 }, whileInView: { pathLength: 1, opacity: 1 }, viewport: { once: true } }

  return (
    <div className={`flex items-center gap-3 ${side === 'left' ? 'lg:flex-row-reverse' : ''}`}>
      <svg
        aria-hidden
        viewBox="0 0 72 24"
        className={`w-9 shrink-0 text-glow lg:w-[72px] ${side === 'left' ? 'lg:-scale-x-100' : ''}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="4" cy="20" r="3" fill="#9eeaff" stroke="none" />
        <motion.path d="M4 20 L24 12 H72" {...draw} transition={{ duration: 0.45, delay }} />
      </svg>
      <motion.div
        className="glass min-w-0 flex-1 px-4 py-3"
        initial={{ opacity: 0, x: side === 'left' ? -14 : 14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: delay + 0.25 }}
      >
        {label && <p className="text-xs text-pale">{label}</p>}
        <p className="text-[15px] leading-snug">{children}</p>
      </motion.div>
    </div>
  )
}
