import { motion } from 'motion/react'

/** Thin line on the edge between two sections. It opens from the middle when it comes into view. */
export default function Divider() {
  return (
    <motion.div
      aria-hidden
      className="wrap relative z-10 h-0"
      initial="closed"
      whileInView="open"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      <motion.div
        className="h-0.5 -translate-y-px bg-gradient-to-r from-transparent via-glow to-transparent"
        variants={{ closed: { scaleX: 0 }, open: { scaleX: 1 } }}
        transition={{ duration: 0.9, ease: [0.3, 0.7, 0.2, 1] }}
      />
    </motion.div>
  )
}
