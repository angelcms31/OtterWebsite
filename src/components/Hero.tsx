import type { PointerEvent } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { hero } from '../content'
import { useReduced } from '../lib/useMediaQuery'
import Dust from './Dust'

const FLICKER = { duration: 0.9, times: [0, 0.12, 0.2, 0.34, 0.42, 1] }

function Letters({ text, from, sweep }: { text: string; from: number; sweep?: boolean }) {
  return text.split('').map((char, i) =>
    char === ' ' ? (
      ' '
    ) : (
      <span key={i} className="relative inline-block overflow-hidden pt-[.12em] align-bottom">
        <motion.span
          className="relative inline-block"
          initial={{ y: '115%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 + (from + i) * 0.028, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {char}
          {sweep && (
            <motion.span
              className="absolute inset-0 text-glow"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.45, delay: 1.5 + i * 0.08 }}
            >
              {char}
            </motion.span>
          )}
        </motion.span>
      </span>
    ),
  )
}

export default function Hero({ ready, fromLoader }: { ready: boolean; fromLoader: boolean }) {
  const reduced = useReduced()
  const angle = useMotionValue(0)
  const rotate = useSpring(angle, { stiffness: 60, damping: 18 })
  const follow = (e: PointerEvent) => {
    if (!reduced && e.pointerType === 'mouse') angle.set((e.clientX / window.innerWidth - 0.5) * 10)
  }
  const rise = (i: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.6, delay: 0.1 + i * 0.09 },
  })

  return (
    <section id="home" onPointerMove={follow} className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[72px]">
      {ready && (
        <motion.div
          aria-hidden
          style={{ rotate }}
          className="absolute bottom-[118px] left-1/2 -ml-[max(46vw,220px)] h-[78%] w-[max(92vw,440px)] origin-bottom"
        >
          <motion.div
            className="cone-wrap absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.7 }}
          >
            <div className="cone h-full w-full" />
          </motion.div>
          {!reduced && <Dust className="absolute inset-0 h-full w-full" />}
        </motion.div>
      )}

      <div className="wrap relative flex flex-1 flex-col items-center justify-center py-8 text-center">
        <motion.p {...rise(0)} className="arcade text-pale max-sm:text-[8px]">
          {hero.label}
        </motion.p>
        <motion.p {...rise(1)} className="mt-5 inline-flex items-center gap-3 rounded-full border border-pale/25 bg-night/60 px-4 py-2 text-sm">
          <span className="pulse-dot relative h-2 w-2 rounded-full bg-ice" />
          {hero.live}
        </motion.p>
        <h1 className="mt-7 font-display text-[clamp(1.75rem,7.5vw,6.5rem)] font-bold leading-[1.02] tracking-tight">
          <span className="sr-only">
            {hero.line1} {hero.line2} {hero.accent}
          </span>
          <span aria-hidden className={ready ? '' : 'invisible'}>
            <span className="block whitespace-nowrap">{ready ? <Letters text={hero.line1} from={0} /> : hero.line1}</span>
            <span className="block whitespace-nowrap">
              {ready ? (
                <>
                  <Letters text={hero.line2} from={12} /> <Letters text={hero.accent} from={20} sweep />
                </>
              ) : (
                hero.line2
              )}
            </span>
          </span>
        </h1>
        <motion.p {...rise(4)} className="mt-6 max-w-[56ch] text-base leading-relaxed text-pale sm:text-lg">
          {hero.sub}
        </motion.p>
        <motion.div {...rise(5)} className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#team" className="btn-deep">
            {hero.primary}
          </a>
          <a href="#products" className="btn-outline bg-night/40">
            {hero.secondary}
          </a>
        </motion.div>
      </div>

      <div className="relative flex h-[120px] flex-col items-center">
        <div className="h-1 w-[min(86vw,760px)]">
          {ready && (
            <motion.div layoutId="light-bar" className="h-1 w-full rounded-full" transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}>
              <motion.div
                className="h-full w-full rounded-full bg-white"
                style={{ boxShadow: '0 0 14px 2px #cfe0ff, 0 0 60px 12px rgba(61,109,255,.9)' }}
                initial={{ scaleX: fromLoader ? 1 : 0, opacity: 0.3 }}
                animate={{ scaleX: 1, opacity: reduced ? 1 : [0.3, 1, 0.25, 0.9, 0.45, 1] }}
                transition={{ scaleX: { duration: 0.6, ease: 'easeOut' }, opacity: reduced ? { duration: 0.3 } : { ...FLICKER, delay: 0.2 } }}
              />
            </motion.div>
          )}
        </div>
        <a href="#about" className="mt-7 flex flex-col items-center gap-2 p-2 text-pale">
          <span className="arcade">{hero.scroll}</span>
          <ChevronDown aria-hidden size={18} className="bounce-cue" />
        </a>
      </div>
    </section>
  )
}
