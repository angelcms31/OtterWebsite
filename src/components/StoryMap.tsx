import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { story } from '../content'
import { Intro, LevelText, Node } from './StoryParts'

gsap.registerPlugin(ScrollTrigger)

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

/** Sideways map for large screens. Loaded on its own, so phones never download GSAP. */
export default function StoryMap() {
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const line = useRef<SVGPathElement>(null)
  const [reached, setReached] = useState(0)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    // The line draws and the levels unlock with the scroll, and both rewind on the way back up.
    const update = (progress: number) => {
      const overflow = Math.max(WIDTH - document.documentElement.clientWidth, 0)
      // Finishes a little early, so the last level gets a moment on screen.
      const drawn = Math.min(progress / 0.92, 1)
      gsap.set(track.current, { x: -progress * overflow })
      // Set directly: GSAP rounds this value to 0 or 1.
      line.current!.style.strokeDashoffset = String(1 - drawn)
      setReached(Math.floor(drawn * LAST + 0.02))
    }
    const travel = ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => update(self.progress),
      onRefresh: (self) => update(self.progress),
    })
    // The first level unlocks as the section comes into view.
    const entry = ScrollTrigger.create({
      trigger: root.current,
      start: 'top 45%',
      end: 'max',
      onToggle: (self) => setEntered(self.isActive),
      onRefresh: (self) => setEntered(self.progress > 0),
    })
    update(travel.progress)
    return () => {
      travel.kill()
      entry.kill()
    }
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
              const on = entered && i <= reached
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
