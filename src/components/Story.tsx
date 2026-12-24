import { lazy, Suspense } from 'react'
import { motion } from 'motion/react'
import { story } from '../content'
import { useMediaQuery } from '../lib/useMediaQuery'
import Reveal from './Reveal'
import { Intro, LevelText, Node } from './StoryParts'

const StoryMap = lazy(() => import('./StoryMap'))
const LAST = story.levels.length - 1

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
      {pinned ? (
        // The placeholder is as tall as the map, so nothing below it moves.
        <Suspense fallback={<div className="h-[340vh]" />}>
          <StoryMap />
        </Suspense>
      ) : (
        <VerticalMap />
      )}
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
