import { motion } from 'motion/react'
import { FileLock2, GraduationCap, ShieldCheck, Wrench } from 'lucide-react'
import { powerUps } from '../content'
import { useLite, useReduced } from '../lib/useMediaQuery'
import Reveal from './Reveal'

const icons = { privacy: FileLock2, access: Wrench, safety: ShieldCheck, skills: GraduationCap }

function Burst({ delay }: { delay: number }) {
  return Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2
    return (
      <motion.span
        key={i}
        aria-hidden
        className="absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] h-1.5 w-1.5 bg-ice"
        initial={{ x: 0, y: 0, opacity: 0 }}
        whileInView={{ x: Math.cos(a) * 62, y: Math.sin(a) * 62, opacity: [0, 1, 0] }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay, ease: 'easeOut' }}
      />
    )
  })
}

export default function PowerUps() {
  const reduced = useReduced()
  const lite = useLite()
  return (
    <section id="why" className="bg-gradient-to-b from-night to-deep py-16 sm:py-28">
      <div className="wrap">
        <Reveal>
          <h2 className="title">{powerUps.title}</h2>
        </Reveal>
        {/* The grid starts the animation for every card. A card turned on its side is too thin for some browsers to notice. */}
        <motion.div
          className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 lg:grid-cols-2"
          style={{ perspective: 1200 }}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.15 }}
        >
          {powerUps.items.map((item, i) => {
            const Icon = icons[item.icon]
            return (
              <motion.article
                key={item.title}
                className="glass flex gap-4 p-5 sm:gap-7 sm:p-8"
                variants={{ hidden: { opacity: 0, scale: 0.6, rotateY: 100 }, shown: { opacity: 1, scale: 1, rotateY: 0 } }}
                transition={{ type: 'spring', stiffness: 130, damping: 15, delay: i * 0.09 }}
              >
                <div className="relative h-14 w-14 shrink-0 sm:h-20 sm:w-20">
                  {!reduced && !lite && <Burst delay={0.35 + i * 0.09} />}
                  <span className="relative grid h-full w-full place-items-center rounded-2xl bg-royal shadow-glow">
                    <Icon aria-hidden className="h-[26px] w-[26px] sm:h-9 sm:w-9" />
                  </span>
                </div>
                <div>
                  <h3 className="pt-1 font-display text-2xl font-bold leading-tight sm:text-3xl">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-pale sm:mt-3 sm:text-lg sm:leading-relaxed">{item.text}</p>
                  {item.source && <p className="mt-3 text-xs text-pale">{item.source}</p>}
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
