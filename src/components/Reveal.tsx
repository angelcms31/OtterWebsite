import type { ReactNode } from 'react'
import { motion } from 'motion/react'

type Props = { children: ReactNode; className?: string; index?: number }

export const inView = { once: true, amount: 0.2 } as const

export default function Reveal({ children, className, index = 0 }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}
