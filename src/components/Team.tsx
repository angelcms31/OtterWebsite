import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { animate, motion, useInView, useMotionValue, useTransform, type MotionValue } from 'motion/react'
import { Plus } from 'lucide-react'
import { team, type Officer } from '../content'
import { scrollToId } from '../lib/scroll'
import { useMediaQuery, useReduced } from '../lib/useMediaQuery'
import Asset from './Asset'
import Callout from './Callout'
import { LogoMark } from './Logo'
import Reveal from './Reveal'
import Tilt from './Tilt'

const COUNT = team.officers.length + 1
const JOIN = COUNT - 1
const AUTOPLAY_MS = 3800
/** Longer pause after someone picks a card, so they have time to read. */
const AFTER_PICK_MS = 10000

const mod = (n: number) => ((n % COUNT) + COUNT) % COUNT
/** Shortest signed distance around the ring, so the carousel has no ends. */
const around = (n: number) => mod(n + COUNT / 2) - COUNT / 2

type CardProps = {
  index: number
  officer?: Officer
  position: MotionValue<number>
  /** 0 = stacked like a deck, 1 = fully dealt out. */
  spread: MotionValue<number>
  spacing: number
  selected: number
  onPick: (fromKeyboard: boolean) => void
}

function Card({ index, officer, position, spread, spacing, selected, onPick }: CardProps) {
  const offset = useTransform(position, (p) => around(index - p))
  const x = useTransform(() => {
    const d = offset.get()
    const near = Math.max(-1, Math.min(1, d))
    return (near + (d - near) * 0.82) * spacing * spread.get()
  })
  const rotateY = useTransform(offset, (d) => Math.max(-1, Math.min(1, d)) * -38)
  const scale = useTransform(offset, (d) => 1.1 - Math.min(Math.abs(d), 3) * 0.13)
  // Cards fade out before they cross from one end of the ring to the other.
  const opacity = useTransform(offset, [-3, -2, -1, 0, 1, 2, 3], [0, 0.45, 0.75, 1, 0.75, 0.45, 0])
  const zIndex = useTransform(offset, (d) => 10 - Math.round(Math.abs(d)))
  const on = index === selected
  const hidden = Math.abs(around(index - selected)) > 2
  const reduced = useReduced()
  const spin = useMotionValue(0)
  const wasOn = useRef(on)

  // The card does a full flip, back face included, each time it takes the stage.
  useEffect(() => {
    const arrived = on && !wasOn.current
    wasOn.current = on
    if (!arrived || reduced) return
    const flip = animate(spin, [-360, 0], { duration: 0.95, ease: [0.2, 0.7, 0.2, 1] })
    return () => {
      flip.stop()
      spin.set(0)
    }
  }, [on, reduced, spin])

  return (
    <motion.div
      className="absolute left-1/2 top-8 -ml-[95px] h-[270px] w-[190px] md:-ml-[115px] md:h-[320px] md:w-[230px]"
      style={{ x, rotateY, scale, opacity, zIndex, pointerEvents: hidden ? 'none' : 'auto' }}
    >
      <Tilt className={`h-full w-full ${on ? 'float' : ''}`}>
        <motion.div className="relative h-full w-full" style={{ rotateY: spin, transformStyle: 'preserve-3d' }}>
          <button
            type="button"
            onClick={(e) => onPick(e.detail === 0)}
            aria-pressed={officer ? on : undefined}
            tabIndex={hidden ? -1 : 0}
            className={`relative flex h-full w-full flex-col overflow-hidden rounded-2xl border text-left [backface-visibility:hidden] ${
              officer ? 'bg-navy' : 'items-center justify-center border-2 border-dashed border-pale/60 bg-deep text-center'
            } ${on ? 'border-glow shadow-glow-lg' : officer ? 'border-pale/25' : ''}`}
          >
            {officer ? (
              <>
                <Asset src={officer.photo} alt="" label={`${officer.short} photo`} className="w-full flex-1 !rounded-none" />
                <span className="block w-full bg-night/85 px-4 py-3">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-xl font-bold leading-tight">{officer.short}</span>
                    {officer.founder && <span className="text-xs font-medium text-ice">Founder</span>}
                  </span>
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
            {officer && (
              <span aria-hidden className={`absolute inset-0 bg-night transition-opacity duration-300 ${on ? 'opacity-0' : 'opacity-20'}`} />
            )}
            {on && !reduced && (
              <motion.span
                aria-hidden
                className="absolute -inset-y-10 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                initial={{ x: '-160%' }}
                animate={{ x: '360%' }}
                transition={{ duration: 0.8, delay: 0.75, ease: 'easeInOut' }}
              />
            )}
          </button>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 grid place-items-center rounded-2xl border-2 border-glow bg-gradient-to-br from-royal to-navy [backface-visibility:hidden] [transform:rotateY(180deg)]"
          >
            <LogoMark className="h-28 w-28" />
          </span>
        </motion.div>
      </Tilt>
    </motion.div>
  )
}

/** Light pad under the selected card. It sits below every card, so nothing overlaps. */
function Platform() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 100"
      fill="none"
      className="pointer-events-none absolute left-1/2 top-[318px] w-[320px] -translate-x-1/2 overflow-visible md:top-[372px] md:w-[380px]"
    >
      <defs>
        <radialGradient id="pad-light">
          <stop offset="0" stopColor="#3d6dff" stopOpacity="0.85" />
          <stop offset="0.6" stopColor="#1e4bd2" stopOpacity="0.35" />
          <stop offset="1" stopColor="#1e4bd2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="50" rx="196" ry="47" fill="url(#pad-light)" />
      <ellipse cx="200" cy="50" rx="194" ry="46" stroke="#3d6dff" strokeWidth="2" />
      <ellipse cx="200" cy="50" rx="138" ry="31" stroke="#cfe0ff" strokeOpacity="0.45" strokeWidth="1.25" />
      {/* A light gliding around the rim: a wide soft stroke under a thin bright one. */}
      <g className="glide" stroke="#9eeaff" strokeLinecap="round" strokeDasharray="18 82">
        <ellipse cx="200" cy="50" rx="194" ry="46" pathLength="100" strokeWidth="8" strokeOpacity="0.25" />
        <ellipse cx="200" cy="50" rx="194" ry="46" pathLength="100" strokeWidth="2.5" />
      </g>
    </svg>
  )
}

function Burst() {
  return Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * Math.PI * 2
    const reach = i % 2 ? 1 : 1.35
    return (
      <motion.span
        key={i}
        aria-hidden
        className={`pointer-events-none absolute left-1/2 top-[190px] h-2 w-2 ${i % 3 ? 'bg-glow' : 'bg-ice'}`}
        initial={{ x: 0, y: 0, opacity: 0, rotate: 0 }}
        animate={{ x: Math.cos(angle) * 210 * reach, y: Math.sin(angle) * 175 * reach, opacity: [0, 1, 0], rotate: 180 }}
        transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
      />
    )
  })
}

function RisingName({ name }: { name: string }) {
  let n = 0
  return (
    <>
      <span className="sr-only">{name}</span>
      <span aria-hidden>
        {name.split(' ').map((word, w) => (
          <span key={w}>
            <span className="inline-block overflow-hidden whitespace-nowrap pt-[.12em] align-bottom">
              {word.split('').map((char, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ y: '115%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + n++ * 0.02, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  {char}
                </motion.span>
              ))}
            </span>{' '}
          </span>
        ))}
      </span>
    </>
  )
}

function Profile({ officer, on }: { officer: Officer; on: boolean }) {
  const reduced = useReduced()
  return (
    <>
      <h3 className="mt-4 text-center font-display text-[clamp(1.9rem,4.4vw,3.5rem)] font-bold leading-none">
        <RisingName key={String(on)} name={officer.name} />
      </h3>
      <div className="mt-7 grid items-center gap-4 lg:grid-cols-[1fr_300px_1fr] lg:gap-3">
        <motion.div
          className="relative mx-auto h-[240px] w-[192px] sm:h-[300px] sm:w-[240px] overflow-hidden rounded-2xl lg:order-2 lg:h-[350px] lg:w-[290px]"
          initial={false}
          animate={on ? { y: 0, scale: 1 } : { y: 40, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 170, damping: 18 }}
        >
          <Asset src={officer.photo} alt={`Portrait of ${officer.name}`} className="h-full w-full" />
          {on && !reduced && (
            <motion.span
              aria-hidden
              className="absolute inset-x-0 top-0 h-full border-b-2 border-ice bg-gradient-to-t from-glow/50 to-transparent to-40%"
              initial={{ y: '-100%' }}
              animate={{ y: '102%' }}
              transition={{ duration: 0.9, delay: 0.15, ease: 'easeInOut' }}
            />
          )}
        </motion.div>
        {/* The key remounts the callouts so their lines redraw on each selection. */}
        <div key={`role-${on}`} className="lg:order-1">
          <Callout side="left" index={0} label="Role">
            {officer.founder ? `Founder & ${officer.role}` : officer.role}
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
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <a href={team.join.community.href} target="_blank" rel="noreferrer" className="btn-white">
          {team.join.community.label}
        </a>
        <a href="#contact" className="btn-outline">
          {team.join.contact}
        </a>
      </div>
    </div>
  )
}

const nameAt = (i: number) => team.officers[mod(i)]?.short ?? team.join.text

/**
 * Invisible strip along one side of the carousel. Only the side under the mouse lights up,
 * with a slim arrow and the name of the next officer. Touch screens swipe instead.
 */
function Edge({ side, name, onClick }: { side: 'left' | 'right'; name: string; onClick: () => void }) {
  const left = side === 'left'
  return (
    <button
      type="button"
      data-cursor-quiet
      aria-label={left ? 'Previous officer' : 'Next officer'}
      onClick={onClick}
      className={`group/edge absolute inset-y-0 z-20 w-[12%] opacity-0 transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:pointer-events-none ${left ? 'left-0' : 'right-0'}`}
    >
      <span
        aria-hidden
        className={`absolute inset-y-0 w-[180%] ${left ? 'left-0 bg-[radial-gradient(ellipse_60%_50%_at_0%_50%,rgba(61,109,255,.6),transparent)]' : 'right-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_50%,rgba(61,109,255,.6),transparent)]'}`}
      />
      <span
        aria-hidden
        className={`absolute inset-y-0 flex items-center gap-3 transition-transform duration-300 ease-out group-hover/edge:translate-x-0 group-focus-visible/edge:translate-x-0 ${left ? 'left-5 -translate-x-4 xl:left-8' : 'right-5 translate-x-4 flex-row-reverse xl:right-8'}`}
      >
        <svg
          viewBox="0 0 16 56"
          className={`h-14 w-4 ${left ? '' : '-scale-x-100'}`}
          fill="none"
          stroke="#fff"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2 L2 28 L14 54" />
        </svg>
        <span className="hidden whitespace-nowrap pt-1 font-display text-lg font-semibold xl:block">{name}</span>
      </span>
    </button>
  )
}

export default function Team() {
  const start = team.officers.findIndex((o) => o.id === team.defaultId)
  const [selected, setSelected] = useState(start)
  const [wait, setWait] = useState(AUTOPLAY_MS)
  const [resting, setResting] = useState(false)
  const reduced = useReduced()
  const spacing = useMediaQuery('(min-width: 768px)') ? 235 : 165
  const stage = useRef<HTMLDivElement>(null)
  const visible = useInView(stage, { amount: 0.5 })
  const position = useMotionValue(start)
  const target = useRef(start) // Keeps counting past the last card; mod() maps it to an officer.
  const grabbed = useRef(start)
  const dragged = useRef(false)
  const running = !reduced && !resting && visible
  const spread = useMotionValue(reduced ? 1 : 0)

  useEffect(() => {
    if (visible) animate(spread, 1, reduced ? { duration: 0 } : { type: 'spring', stiffness: 70, damping: 13 })
  }, [visible, reduced, spread])

  const moveTo = (n: number) => {
    target.current = n
    setSelected(mod(n))
    if (reduced) position.set(n)
    else animate(position, n, { type: 'spring', stiffness: 120, damping: 20 })
  }
  const choose = (n: number) => {
    setWait(AFTER_PICK_MS)
    moveTo(n)
  }

  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => {
      setWait(AUTOPLAY_MS)
      moveTo(target.current + 1)
    }, wait)
    return () => clearTimeout(timer)
  }, [running, selected, wait])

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

  return (
    <section id="team" className="relative overflow-hidden bg-gradient-to-b from-night via-deep to-night py-16 sm:py-28">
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
            className="relative h-[410px] cursor-grab touch-pan-y select-none active:cursor-grabbing md:h-[470px]"
            style={{ perspective: 1100 }}
            onPointerDownCapture={() => (dragged.current = false)}
            onPanStart={() => {
              dragged.current = true
              grabbed.current = position.get()
              position.stop()
              setWait(AFTER_PICK_MS)
            }}
            onPan={(_, info) => position.set(grabbed.current - info.offset.x / spacing)}
            onPanEnd={(_, info) => {
              // A quick flick helps finish the move, but never skips an extra card.
              const flick = Math.max(-0.5, Math.min(0.5, (info.velocity.x * 0.15) / spacing))
              moveTo(Math.round(position.get() - flick))
            }}
          >
            <Platform />
            {!reduced && <Burst key={selected} />}
            {Array.from({ length: COUNT }, (_, i) => (
              <Card
                key={i}
                index={i}
                officer={team.officers[i]}
                position={position}
                spread={spread}
                spacing={spacing}
                selected={selected}
                onPick={(fromKeyboard) => pick(i, fromKeyboard)}
              />
            ))}
          </motion.div>
          <Edge side="left" name={nameAt(selected - 1)} onClick={() => choose(target.current - 1)} />
          <Edge side="right" name={nameAt(selected + 1)} onClick={() => choose(target.current + 1)} />
        </div>

        <div className="wrap mt-6">
          <div aria-live={running ? 'off' : 'polite'} className="glass relative overflow-hidden px-4 py-7 sm:px-8 sm:py-8">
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
    </section>
  )
}
