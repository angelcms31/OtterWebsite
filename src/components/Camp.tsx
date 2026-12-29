import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { camp } from '../content'
import { lockScroll } from '../lib/scroll'
import { useMediaQuery } from '../lib/useMediaQuery'
import Asset from './Asset'
import Reveal, { inView } from './Reveal'

const STRIP_WIDTH = 1780

function Lightbox({ index, onChange, onClose }: { index: number; onChange: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const photo = camp.photos[index]
  const step = (n: number) => onChange((index + n + camp.photos.length) % camp.photos.length)

  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    lockScroll(true)
    return () => {
      lockScroll(false)
      dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={photo.caption}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1)
        if (e.key === 'ArrowLeft') step(-1)
      }}
      className="m-auto w-[min(94vw,1000px)] rounded-2xl border border-pale/25 bg-deep p-3 text-white backdrop:bg-night/90"
    >
      <Asset key={photo.src} src={photo.src} alt={photo.caption} fit="contain" eager className="h-[min(68vh,640px)] w-full rounded-xl" />
      <div className="mt-3 flex items-center gap-2">
        <p className="flex-1 pl-2">{photo.caption}</p>
        {[
          { label: 'Previous photo', Icon: ChevronLeft, act: () => step(-1) },
          { label: 'Next photo', Icon: ChevronRight, act: () => step(1) },
          { label: 'Close', Icon: X, act: onClose },
        ].map(({ label, Icon, act }) => (
          <button key={label} type="button" aria-label={label} onClick={act} className="grid h-11 w-11 place-items-center rounded-full border border-pale/40 transition-colors duration-150 hover:border-ice hover:bg-ice hover:text-night">
            <Icon size={20} />
          </button>
        ))}
      </div>
    </dialog>
  )
}

function Filmstrip({ onOpen }: { onOpen: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const parallax = useMediaQuery('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, (p) => {
    const end = Math.min(-80, window.innerWidth - STRIP_WIDTH - 80)
    return 100 + p * (end - 100)
  })

  return (
    <div ref={ref} className="mt-14 lg:-rotate-2">
      <div className={parallax ? '' : 'no-bar snap-x snap-mandatory overflow-x-auto overscroll-x-contain px-5'}>
        <motion.div style={parallax ? { x } : undefined} className="w-max border-y-4 border-royal bg-navy shadow-glow">
          <div aria-hidden className="perf h-5" />
          <ul className="flex gap-3 px-3">
            {camp.photos.map((p, i) => (
              <li key={p.src} className="snap-center">
                <button type="button" onClick={() => onOpen(i)} aria-label={`Open photo: ${p.caption}`} className="group relative block overflow-hidden rounded-lg">
                  <Asset
                    src={p.src}
                    alt=""
                    label={`${p.caption} photo`}
                    className="aspect-[4/3] w-[76vw] max-w-[340px] transition-transform duration-300 group-hover:scale-[1.04] lg:w-[340px]"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-night/85 px-4 py-2 text-left text-sm">{p.caption}</span>
                </button>
              </li>
            ))}
          </ul>
          <div aria-hidden className="perf h-5" />
        </motion.div>
      </div>
    </div>
  )
}

export default function Camp() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="otter-camp" className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,rgba(30,75,210,.5),transparent_55%)] py-16 sm:py-28">
      <Reveal className="wrap flex flex-col items-center text-center">
        <Asset src={camp.logo} alt="Otter Camp Arcade Run title screen" className="aspect-[1.72] w-full max-w-[620px] rounded-2xl shadow-glow-lg" />
        <h2 className="mt-7 font-display text-[clamp(2rem,4.4vw,3.6rem)] font-bold leading-[1.05]">{camp.title}</h2>
        <p className="mt-3 text-lg text-pale">{camp.line}</p>
      </Reveal>

      <Filmstrip onOpen={setOpen} />

      <ol className="wrap mt-16 flex max-w-[760px] items-start">
        {camp.stages.map((stage, i) => (
          <li key={stage} className={`flex items-start ${i ? 'flex-1' : ''}`}>
            {i > 0 && (
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.35 }}
                className="mt-6 h-1 flex-1 origin-left bg-glow"
              />
            )}
            <span className="flex w-20 flex-col items-center gap-3">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={inView}
                transition={{ type: 'spring', stiffness: 300, damping: 16, delay: i * 0.35 + 0.15 }}
                className="grid h-12 w-12 place-items-center rounded-full bg-royal shadow-glow"
              >
                <Check aria-hidden size={22} strokeWidth={3} />
              </motion.span>
              <span className="arcade">
                {stage}
                <span className="sr-only"> (complete)</span>
              </span>
            </span>
          </li>
        ))}
      </ol>

      {open !== null && <Lightbox index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  )
}
