import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { animate, motion, useInView, useMotionValue, useTransform, type MotionValue } from 'motion/react'
import { ChevronLeft, ChevronRight, Pause, Play, Plus } from 'lucide-react'
import { team, type Officer } from '../content'
import { scrollToId } from '../lib/scroll'
import { useMediaQuery, useReduced } from '../lib/useMediaQuery'
import Asset from './Asset'
import Callout from './Callout'
import Reveal from './Reveal'
import Tilt from './Tilt'

const COUNT = team.officers.length + 1
const JOIN = COUNT - 1
const AUTOPLAY_MS = 3200

const mod = (n: number) => ((n % COUNT) + COUNT) % COUNT
/** Shortest signed distance around the ring, so the carousel has no ends. */
const around = (n: number) => mod(n + COUNT / 2) - COUNT / 2

type CardProps = {
  index: number
  officer?: Officer
  position: MotionValue<number>
  spacing: number
  selected: number
  onPick: (fromKeyboard: boolean) => void
}

function Card({ index, officer, position, spacing, selected, onPick }: CardProps) {
  const offset = useTransform(position, (p) => around(index - p))
  const x = useTransform(offset, (d) => Math.sign(d) * Math.min(Math.abs(d), 1) * spacing + (d - Math.sign(d) * Math.min(Math.abs(d), 1)) * spacing * 0.82)
  const rotateY = useTransform(offset, (d) => Math.max(-1, Math.min(1, d)) * -38)
  const scale = useTransform(offset, (d) => 1.1 - Math.min(Math.abs(d), 3) * 0.13)
  // Cards fade out before they cross from one end of the ring to the other.
  const opacity = useTransform(offset, [-3, -2, -1, 0, 1, 2, 3], [0, 0.45, 0.75, 1, 0.75, 0.45, 0])
  const zIndex = useTransform(offset, (d) => 10 - Math.round(Math.abs(d)))
  const on = index === selected
  const hidden = Math.abs(around(index - selected)) > 2

  return (
    <motion.div
      className="absolute left-1/2 top-8 -ml-[95px] h-[270px] w-[190px] md:-ml-[115px] md:h-[320px] md:w-[230px]"
      style={{ x, rotateY, scale, opacity, zIndex, pointerEvents: hidden ? 'none' : 'auto' }}
    >
      <Tilt className="h-full w-full">
        <button
          type="button"
          onClick={(e) => onPick(e.detail === 0)}
          aria-pressed={officer ? on : undefined}
          tabIndex={hidden ? -1 : 0}
          className={`relative flex h-full w-full flex-col overflow-hidden rounded-2xl border text-left ${
            officer ? 'bg-navy' : 'items-center justify-center border-2 border-dashed border-pale/60 bg-deep text-center'
          } ${on ? 'border-glow shadow-glow-lg' : officer ? 'border-pale/20 grayscale' : ''}`}
        >
          {officer ? (
            <>
              <Asset src={officer.photo} alt="" label={`${officer.short} photo`} className="w-full flex-1 !rounded-none" />
              <span className="block w-full bg-night/85 px-4 py-3">
                <span className="block font-display text-xl font-bold leading-tight">{officer.short}</span>
                <span className="block text-xs text-pale">{officer.role}</span>
              </span>
            </>
          ) : (
            <>
              <Plus aria-hidden size={30} />
              <span className="arcade mt-4">{team.join.title}</span>
              <span className="mt-2 text-sm text-pale">{team.join.text}</span>
            </>
          )}
        </button>
      </Tilt>
    </motion.div>
  )
}

function Profile({ officer, on }: { officer: Officer; on: boolean }) {
  return (
    <>
      <h3 className="mt-4 text-center font-display text-[clamp(1.9rem,4.4vw,3.5rem)] font-bold leading-none">{officer.name}</h3>
      <div className="mt-7 grid items-center gap-4 lg:grid-cols-[1fr_300px_1fr] lg:gap-3">
        <Asset
          src={officer.photo}
          alt={`Portrait of ${officer.name}`}
          className="mx-auto h-[300px] w-[240px] rounded-2xl lg:order-2 lg:h-[350px] lg:w-[290px]"
        />
        {/* The key remounts the callouts so their lines redraw on each selection. */}
        <div key={`role-${on}`} className="lg:order-1">
          <Callout side="left" index={0} label="Role">
            {officer.role}
          </Callout>
        </div>
        <div key={`more-${on}`} className="grid gap-4 lg:order-3 lg:gap-10">
          <Callout side="right" index={1} label="What they lead">
            {officer.leads}
          </Callout>
          {officer.track && (
            <Callout side="right" index={2} label="Otter Camp track">
              {officer.track}
            </Callout>
          )}
        </div>
      </div>
    </>
  )
}

function Join() {
  return (
    <div className="flex h-full flex-col items-center justify-center py-12 text-center">
      <h3 className="title">{team.join.text}</h3>
      <a href="#contact" className="btn-white mt-7">
        Contact us
      </a>
    </div>
  )
}

export default function Team() {
  const start = team.officers.findIndex((o) => o.id === team.defaultId)
  const [selected, setSelected] = useState(start)
  const [playing, setPlaying] = useState(true)
  const [resting, setResting] = useState(false)
  const reduced = useReduced()
  const spacing = useMediaQuery('(min-width: 768px)') ? 235 : 165
  const stage = useRef<HTMLDivElement>(null)
  const visible = useInView(stage, { amount: 0.5 })
  const position = useMotionValue(start)
  const target = useRef(start) // Keeps counting past the last card; mod() maps it to an officer.
  const grabbed = useRef(start)
  const dragged = useRef(false)
  const autoplay = playing && !reduced

  const moveTo = (n: number) => {
    target.current = n
    setSelected(mod(n))
    if (reduced) position.set(n)
    else animate(position, n, { type: 'spring', stiffness: 120, damping: 20 })
  }
  const choose = (n: number) => {
    setPlaying(false)
    moveTo(n)
  }

  useEffect(() => {
    if (!autoplay || resting || !visible) return
    const timer = setTimeout(() => moveTo(target.current + 1), AUTOPLAY_MS)
    return () => clearTimeout(timer)
  })

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    choose(target.current + (e.key === 'ArrowRight' ? 1 : -1))
  }
  const pick = (i: number, fromKeyboard: boolean) => {
    // Ignore the click a mouse drag ends with, but never a key press.
    if (dragged.current && !fromKeyboard) return
    choose(target.current + around(i - selected))
    if (i === JOIN) scrollToId('contact')
  }

  const control = 'grid h-11 w-11 place-items-center rounded-full border border-pale/40'

  return (
    <section id="team" className="relative overflow-hidden bg-gradient-to-b from-night via-deep to-night py-24 sm:py-28">
      <Reveal className="wrap text-center">
        <h2 className="title">{team.title}</h2>
      </Reveal>

      {/* Autoplay rests while someone is pointing at or tabbing through the section. */}
      <div
        onPointerEnter={(e) => e.pointerType === 'mouse' && setResting(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setResting(false)}
        onFocus={(e) => e.target.matches(':focus-visible') && setResting(true)}
        onBlur={() => setResting(false)}
      >
        <div ref={stage} role="group" aria-roledescription="carousel" aria-label="OSS officers" onKeyDown={onKey} className="relative mt-8">
          <motion.div
            className="relative h-[350px] cursor-grab touch-pan-y select-none active:cursor-grabbing md:h-[400px]"
            style={{ perspective: 1100 }}
            onPointerDownCapture={() => (dragged.current = false)}
            onPanStart={() => {
              dragged.current = true
              grabbed.current = position.get()
              position.stop()
              setPlaying(false)
            }}
            onPan={(_, info) => position.set(grabbed.current - info.offset.x / spacing)}
            onPanEnd={(_, info) => moveTo(Math.round(position.get() - (info.velocity.x * 0.15) / spacing))}
          >
            {Array.from({ length: COUNT }, (_, i) => (
              <Card
                key={i}
                index={i}
                officer={team.officers[i]}
                position={position}
                spacing={spacing}
                selected={selected}
                onPick={(fromKeyboard) => pick(i, fromKeyboard)}
              />
            ))}
          </motion.div>
          <div className="flex justify-center gap-3">
            <button type="button" aria-label="Previous officer" onClick={() => choose(target.current - 1)} className={control}>
              <ChevronLeft size={20} />
            </button>
            {!reduced && (
              <button type="button" aria-label={playing ? 'Pause carousel' : 'Play carousel'} onClick={() => setPlaying(!playing)} className={control}>
                {playing ? <Pause size={18} /> : <Play size={18} />}
              </button>
            )}
            <button type="button" aria-label="Next officer" onClick={() => choose(target.current + 1)} className={control}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="wrap mt-10">
          <div aria-live={autoplay ? 'off' : 'polite'} className="glass relative overflow-hidden px-5 py-8 sm:px-8">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_70%,rgba(30,75,210,.55),transparent_60%)]" />
            <p className="arcade relative text-center text-pale">{team.panelLabel}</p>
            {/* All profiles share one grid cell, so the panel height never jumps. */}
            <div className="relative grid">
              {Array.from({ length: COUNT }, (_, i) => {
                const officer = team.officers[i]
                const on = i === selected
                return (
                  <motion.div
                    key={i}
                    data-profile={on ? 'active' : undefined}
                    inert={!on}
                    className="min-w-0 [grid-area:1/1]"
                    initial={false}
                    animate={on ? { opacity: 1, visibility: 'visible' } : { opacity: 0, transitionEnd: { visibility: 'hidden' } }}
                    transition={{ duration: 0.25 }}
                  >
                    {officer ? <Profile officer={officer} on={on} /> : <Join />}
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-[62ch] px-5 text-center text-sm text-pale">{team.note}</p>
    </section>
  )
}
