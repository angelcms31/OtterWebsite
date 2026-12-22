import { useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useSpring } from 'motion/react'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { team } from '../content'
import { scrollToId } from '../lib/scroll'
import { useMediaQuery, useReduced } from '../lib/useMediaQuery'
import Asset from './Asset'
import Callout from './Callout'
import Reveal from './Reveal'
import Tilt from './Tilt'

const COUNT = team.officers.length + 1

export default function Team() {
  const [selected, setSelected] = useState(() => team.officers.findIndex((o) => o.id === team.defaultId))
  const wide = useMediaQuery('(min-width: 768px)')
  const reduced = useReduced()
  const dragged = useRef(false)
  const pull = useSpring(0, { stiffness: 300, damping: 30 })
  const spacing = wide ? 208 : 150
  const officer = team.officers[selected]

  const go = (i: number) => setSelected(Math.max(0, Math.min(COUNT - 1, i)))
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    go(selected + (e.key === 'ArrowRight' ? 1 : -1))
  }
  const pick = (i: number, fromKeyboard: boolean) => {
    // Ignore the click a mouse drag ends with, but never a key press.
    if (dragged.current && !fromKeyboard) return
    go(i)
    if (i === COUNT - 1) scrollToId('contact')
  }

  return (
    <section id="team" className="relative overflow-hidden bg-gradient-to-b from-night via-deep to-night py-24 sm:py-28">
      <Reveal className="wrap text-center">
        <h2 className="title">{team.title}</h2>
      </Reveal>

      <div role="group" aria-roledescription="carousel" aria-label="OSS officers" onKeyDown={onKey} className="relative mt-10">
        <motion.div
          className="relative h-[330px] cursor-grab touch-pan-y select-none active:cursor-grabbing md:h-[370px]"
          style={{ x: pull }}
          onPointerDownCapture={() => (dragged.current = false)}
          onPan={(_, info) => {
            if (Math.abs(info.offset.x) > 8) dragged.current = true
            if (!reduced) pull.set(info.offset.x * 0.6)
          }}
          onPanEnd={(_, info) => {
            pull.set(0)
            const throwX = info.offset.x + info.velocity.x * 0.15
            if (Math.abs(throwX) > 40) go(selected - (Math.round(throwX / spacing) || Math.sign(throwX)))
          }}
        >
          {Array.from({ length: COUNT }, (_, i) => {
            const o = team.officers[i]
            const distance = i - selected
            const on = distance === 0
            return (
              <motion.div
                key={o?.id ?? 'join'}
                className="absolute left-1/2 top-6 -ml-[95px] h-[270px] w-[190px] md:-ml-[105px] md:h-[300px] md:w-[210px]"
                initial={false}
                animate={{ x: distance * spacing, scale: on ? 1.08 : 0.84, opacity: on ? 1 : 0.55 }}
                style={{ zIndex: 10 - Math.abs(distance) }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              >
                <Tilt className="h-full w-full">
                  <button
                    type="button"
                    onClick={(e) => pick(i, e.detail === 0)}
                    aria-pressed={o ? on : undefined}
                    className={`relative flex h-full w-full flex-col overflow-hidden rounded-2xl border text-left ${
                      o ? 'bg-navy' : 'items-center justify-center border-2 border-dashed border-pale/60 bg-deep text-center'
                    } ${on ? 'border-glow shadow-glow-lg' : o ? 'border-pale/20 grayscale' : ''}`}
                  >
                    {o ? (
                      <>
                        <Asset src={o.photo} alt="" label={`${o.short} photo`} className="w-full flex-1 !rounded-none" />
                        <span className="block w-full bg-night/85 px-4 py-3">
                          <span className="block font-display text-xl font-bold leading-tight">{o.short}</span>
                          <span className="block text-xs text-pale">{o.role}</span>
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
          })}
        </motion.div>
        <div className="flex justify-center gap-3">
          <button type="button" aria-label="Previous officer" disabled={selected === 0} onClick={() => go(selected - 1)} className="grid h-11 w-11 place-items-center rounded-full border border-pale/40 disabled:opacity-35">
            <ChevronLeft size={20} />
          </button>
          <button type="button" aria-label="Next officer" disabled={selected === COUNT - 1} onClick={() => go(selected + 1)} className="grid h-11 w-11 place-items-center rounded-full border border-pale/40 disabled:opacity-35">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="wrap mt-10">
        <div aria-live="polite" className="glass relative overflow-hidden px-5 py-8 sm:px-8 lg:min-h-[530px]">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_70%,rgba(30,75,210,.55),transparent_60%)]" />
          <p className="arcade relative text-center text-pale">{team.panelLabel}</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={officer?.id ?? 'join'}
              className="relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {officer ? (
                <>
                  <h3 className="mt-4 text-center font-display text-[clamp(1.9rem,4.4vw,3.5rem)] font-bold leading-none">{officer.name}</h3>
                  <div className="mt-7 grid items-center gap-4 lg:grid-cols-[1fr_300px_1fr] lg:gap-3">
                    <Asset
                      src={officer.photo}
                      alt={`Portrait of ${officer.name}`}
                      className="mx-auto h-[300px] w-[240px] rounded-2xl lg:order-2 lg:h-[350px] lg:w-[290px]"
                    />
                    <div className="lg:order-1">
                      <Callout side="left" index={0} label="Role">
                        {officer.role}
                      </Callout>
                    </div>
                    <div className="grid gap-4 lg:order-3 lg:gap-10">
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
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center lg:min-h-[420px]">
                  <h3 className="title">{team.join.text}</h3>
                  <a href="#contact" className="btn-white mt-7">
                    Contact us
                  </a>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mx-auto mt-6 max-w-[62ch] text-center text-sm text-pale">{team.note}</p>
      </div>
    </section>
  )
}
