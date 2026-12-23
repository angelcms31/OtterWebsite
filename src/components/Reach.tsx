import { useEffect, useRef } from 'react'
import { animate, motion, useInView } from 'motion/react'
import { reach } from '../content'
import { useReduced } from '../lib/useMediaQuery'
import Reveal from './Reveal'

type Row = (typeof reach.rows)[number]

const format = (row: Row, value: number) =>
  value.toLocaleString('en-US', { minimumFractionDigits: row.decimals, maximumFractionDigits: row.decimals }) + row.suffix

function Score({ row }: { row: Row }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true })
  const reduced = useReduced()

  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    if (!seen) {
      el.textContent = format(row, 0)
      return
    }
    const run = animate(0, row.value, {
      duration: 1.4,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (v) => (el.textContent = format(row, v)),
    })
    return () => {
      run.stop()
      el.textContent = format(row, row.value)
    }
  }, [row, seen, reduced])

  return (
    <>
      <span className="sr-only">{format(row, row.value)}</span>
      <span ref={ref} aria-hidden>
        {format(row, row.value)}
      </span>
    </>
  )
}

export default function Reach() {
  return (
    <section id="reach" className="py-16 sm:py-28">
      <div className="wrap max-w-[1040px]">
        <Reveal className="text-center">
          <h2 className="title">{reach.title}</h2>
        </Reveal>
        <div className="relative mt-12 overflow-hidden rounded-3xl border-2 border-royal bg-deep px-4 py-4 shadow-glow-lg sm:px-10 sm:py-6">
          <motion.ol initial="hide" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            {reach.rows.map((row, i) => (
              <motion.li
                key={row.label}
                variants={{
                  hide: { opacity: 0, x: i % 2 ? 60 : -60 },
                  show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 160, damping: 22, delay: 0.06 * i } },
                }}
                className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-pale/15 py-4 last:border-0 sm:grid-cols-[3rem_1fr_auto]"
              >
                <span aria-hidden className="arcade hidden text-pale sm:block">
                  {i + 1}
                </span>
                <span className="text-sm text-pale sm:text-lg">{row.label}</span>
                <span className="text-right text-2xl font-semibold tabular-nums sm:text-4xl">
                  <Score row={row} />
                </span>
              </motion.li>
            ))}
          </motion.ol>
          <div aria-hidden className="scanlines pointer-events-none absolute inset-0" />
        </div>
        <p className="mx-auto mt-6 max-w-[70ch] text-center text-sm text-pale">{reach.footnote}</p>
      </div>
    </section>
  )
}
