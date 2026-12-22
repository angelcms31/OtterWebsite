import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { footer } from '../content'
import { useReduced } from '../lib/useMediaQuery'

const CODE = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a']

function Otter() {
  return (
    <svg viewBox="0 0 150 60" width="150" height="60" aria-hidden>
      <path d="M44 34 Q20 26 4 40 Q22 46 46 42Z" fill="#6b4a35" />
      <ellipse cx="74" cy="36" rx="38" ry="15" fill="#7d5840" />
      <ellipse cx="78" cy="41" rx="28" ry="8" fill="#d9b896" />
      <path d="M58 46 q-6 10 -14 10 M92 46 q2 10 12 11" stroke="#6b4a35" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="107" cy="15" r="5" fill="#6b4a35" />
      <circle cx="118" cy="26" r="16" fill="#7d5840" />
      <ellipse cx="126" cy="31" rx="10" ry="7" fill="#d9b896" />
      <circle cx="121" cy="21" r="2.4" fill="#0a1330" />
      <ellipse cx="132" cy="27" rx="3.4" ry="2.4" fill="#0a1330" />
      <path d="M124 33 l-12 1 M124 35 l-11 5" stroke="#fff" strokeWidth="1" />
    </svg>
  )
}

export default function SecretOtter() {
  const reduced = useReduced()
  const [found, setFound] = useState(false)

  useEffect(() => {
    if (reduced) return
    let at = 0
    let timer: ReturnType<typeof setTimeout>
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      // A third "up" still leaves two valid ups in a row.
      if (key === CODE[at]) at++
      else at = key === CODE[0] ? Math.min(at, 2) || 1 : 0
      if (at === CODE.length) {
        at = 0
        setFound(true)
        clearTimeout(timer)
        timer = setTimeout(() => setFound(false), 6000)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(timer)
    }
  }, [reduced])

  return (
    <div role="status" className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      <AnimatePresence>
        {found && (
          <motion.div key="otter" className="absolute bottom-24 left-0" initial={{ x: -170 }} animate={{ x: window.innerWidth + 20 }} transition={{ duration: 5.5, ease: 'linear' }}>
            <motion.div animate={{ y: [0, -14, 0], rotate: [-4, 4, -4] }} transition={{ duration: 1.3, repeat: Infinity }}>
              <Otter />
            </motion.div>
          </motion.div>
        )}
        {found && (
          <motion.p
            key="toast"
            className="absolute inset-x-5 bottom-8 mx-auto w-fit rounded-xl bg-white px-5 py-3 text-center font-medium text-night"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
          >
            {footer.egg}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
