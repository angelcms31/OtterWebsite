import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Check, Lock } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { story } from '../content'
import { useMediaQuery } from '../lib/useMediaQuery'
import Reveal from './Reveal'

gsap.registerPlugin(ScrollTrigger)

type Level = (typeof story.levels)[number]

const GAP = 400
const START = 240
const HIGH = 50
const LOW = 330
const LAST = story.levels.length - 1
const WIDTH = START * 2 + GAP * LAST
const nodeX = (i: number) => START + GAP * i
const nodeY = (i: number) => (i % 2 ? LOW : HIGH)
const PATH = story.levels
  .map((_, i) =>
    i === 0
      ? `M${nodeX(0)} ${nodeY(0)}`
      : `C${nodeX(i) - GAP / 2} ${nodeY(i - 1)} ${nodeX(i) - GAP / 2} ${nodeY(i)} ${nodeX(i)} ${nodeY(i)}`,
  )
  .join(' ')

function Node({ level, on }: { level: Level; on: boolean }) {
  return (
    <motion.span
      aria-hidden
      initial={false}
      animate={{ scale: on ? 1 : 0.6, opacity: on ? 1 : 0.35 }}
      transition={{ type: 'spring', stiffness: 380, damping: 16 }}
      className={`grid h-12 w-12 place-items-center rounded-full border-2 ${level.locked ? 'border-pale/50 bg-deep text-pale' : 'border-white bg-royal shadow-glow'}`}
    >
      {level.locked ? <Lock size={18} /> : <Check size={20} strokeWidth={3} />}
    </motion.span>
  )
}

function LevelText({ level }: { level: Level }) {
  return (
    <>
      <h3 className="font-display text-2xl font-bold">{level.date}</h3>
      <p className="mt-1 text-[15px] leading-snug text-pale">{level.text}</p>
    </>
  )
}

function Intro() {
  return (
    <Reveal className="wrap grid gap-5 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-14">
      <h2 className="title">{story.title}</h2>
      <p className="max-w-[68ch] leading-relaxed text-pale">{story.intro}</p>
    </Reveal>
  )
}

function HorizontalMap() {
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const line = useRef<SVGPathElement>(null)
  const [reached, setReached] = useState(-1)

  useEffect(() => {
    const update = (progress: number) => {
      const vw = document.documentElement.clientWidth
      const overflow = Math.max(WIDTH - vw, 0)
      const head = vw * 0.5 + progress * (nodeX(LAST) - vw * 0.5)
      const drawn = gsap.utils.clamp(0, 1, (head - nodeX(0)) / (GAP * LAST))
      gsap.set(track.current, { x: -progress * overflow })
      gsap.set(line.current, { strokeDashoffset: 1 - drawn })
      setReached((r) => Math.max(r, head < nodeX(0) ? -1 : Math.floor(drawn * LAST + 0.02)))
    }
    const trigger = ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => update(self.progress),
      onRefresh: (self) => update(self.progress),
    })
    update(trigger.progress)
    return () => trigger.kill()
  }, [])

  // The pin is CSS sticky, so the browser holds it without layout shift.
  return (
    <div ref={root} className="h-[340vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-10 overflow-hidden pt-[72px]">
        <Intro />
        <div ref={track} className="relative h-[390px] shrink-0" style={{ width: WIDTH }}>
          <svg aria-hidden width={WIDTH} height={390} className="absolute inset-0" fill="none">
            <mask id="story-line" maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={390}>
              <path ref={line} d={PATH} pathLength={1} stroke="#fff" strokeWidth="14" strokeDasharray="1 1" strokeDashoffset="1" />
            </mask>
            <path d={PATH} stroke="#13286b" strokeWidth="5" strokeLinecap="round" strokeDasharray="0 16" />
            <path d={PATH} stroke="#cfe0ff" strokeWidth="6" strokeLinecap="round" strokeDasharray="0 16" mask="url(#story-line)" />
          </svg>
          <ol>
            {story.levels.map((level, i) => {
              const on = i <= reached
              const high = i % 2 === 0
              return (
                <li key={level.date}>
                  <div className="absolute" style={{ left: nodeX(i) - 24, top: nodeY(i) - 24 }}>
                    <Node level={level} on={on} />
                    {on && !level.locked && (
                      <motion.p
                        aria-hidden
                        initial={{ opacity: 0, x: 8, scale: 0.8 }}
                        animate={{ opacity: [0, 1, 1, 0], x: 0, scale: 1 }}
                        transition={{ duration: 2.4, times: [0, 0.1, 0.85, 1] }}
                        className="arcade absolute left-14 top-2.5 z-20 whitespace-nowrap rounded-md bg-white px-3 py-1.5 text-night"
                      >
                        {story.toast}
                      </motion.p>
                    )}
                  </div>
                  <motion.div
                    initial={false}
                    animate={{ opacity: on ? (level.locked ? 0.85 : 1) : 0, scale: on ? 1 : 0.85, y: on ? 0 : high ? -16 : 16 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className={`glass absolute w-[272px] !bg-deep p-5 ${level.locked ? 'border-dashed' : ''}`}
                    style={{ left: nodeX(i) - 136, ...(high ? { top: HIGH + 40 } : { bottom: 390 - LOW + 40 }) }}
                  >
                    <LevelText level={level} />
                  </motion.div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </div>
  )
}

function VerticalMap() {
  return (
    <div className="pt-16 sm:pt-24">
      <Intro />
      <ol className="wrap mt-12">
        {story.levels.map((level, i) => (
          <li key={level.date} className="relative flex gap-5 pb-9 last:pb-0">
            {i < LAST && (
              <motion.span
                aria-hidden
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="absolute bottom-0 left-[22px] top-12 origin-top border-l-4 border-dotted border-pale/60"
              />
            )}
            <span className="shrink-0">
              <Node level={level} on />
            </span>
            <Reveal className={`glass flex-1 p-5 ${level.locked ? 'border-dashed' : ''}`}>
              {!level.locked && <p className="arcade mb-2 !text-[10px] text-pale">{story.toast}</p>}
              <LevelText level={level} />
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function Story() {
  const pinned = useMediaQuery('(min-width: 1024px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)')
  return (
    <section id="about">
      {pinned ? <HorizontalMap /> : <VerticalMap />}
      <div className="wrap grid gap-5 pb-16 pt-12 sm:pb-24 md:grid-cols-2 lg:pt-6">
        {story.pillars.map((p, i) => (
          <Reveal key={p.title} index={i} className="glass p-7 sm:p-9">
            <h3 className="font-display text-3xl font-bold">{p.title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-pale">{p.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
