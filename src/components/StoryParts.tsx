import { motion } from 'motion/react'
import { Check, Lock } from 'lucide-react'
import { story } from '../content'
import Reveal from './Reveal'

type Level = (typeof story.levels)[number]

export function Node({ level, on }: { level: Level; on: boolean }) {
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

export function LevelText({ level }: { level: Level }) {
  return (
    <>
      <h3 className="font-display text-2xl font-bold">{level.date}</h3>
      <p className="mt-1 text-[15px] leading-snug text-pale">{level.text}</p>
    </>
  )
}

export function Intro() {
  return (
    <Reveal className="wrap grid gap-5 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-14">
      <h2 className="title">{story.title}</h2>
      <p className="max-w-[68ch] leading-relaxed text-pale">{story.intro}</p>
    </Reveal>
  )
}
