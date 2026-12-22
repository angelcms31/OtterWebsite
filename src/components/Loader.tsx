import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { loader } from '../content'

export default function Loader({ onDone }: { onDone: () => void }) {
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const a = setTimeout(() => setLoading(true), 380)
    const b = setTimeout(onDone, 950)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [onDone])

  return (
    <motion.div
      role="status"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-black"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <p className={`font-arcade text-xs text-white ${loading ? '' : 'blink'}`} style={{ animationDuration: '.25s' }}>
        {loading ? loader.loading : loader.start}
      </p>
      <motion.div layoutId="light-bar" className="h-1 w-64 overflow-hidden rounded-full bg-navy">
        <motion.div
          className="h-full origin-left rounded-full bg-white"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: loading ? 1 : 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  )
}
