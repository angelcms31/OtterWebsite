import { motion } from 'motion/react'
import { FileLock2, GraduationCap, ShieldCheck, Wrench } from 'lucide-react'
import { powerUps } from '../content'
import { useReduced } from '../lib/useMediaQuery'
import Reveal, { inView } from './Reveal'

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
  return (
    <section id="why" className="bg-gradient-to-b from-night to-deep py-24 sm:py-28">
      <div className="wrap">
        <Reveal>
          <h2 className="title">{powerUps.title}</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" style={{ perspective: 1200 }}>
          {powerUps.items.map((item, i) => {
            const Icon = icons[item.icon]
            return (
              <motion.article
                key={item.title}
                data-cursor
                className="glass p-6"
                initial={{ opacity: 0, scale: 0.6, rotateY: 100 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={inView}
                transition={{ type: 'spring', stiffness: 130, damping: 15, delay: i * 0.09 }}
              >
                <div className="relative h-14 w-14">
                  {!reduced && <Burst delay={0.35 + i * 0.09} />}
                  <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-royal shadow-glow">
                    <Icon aria-hidden size={26} />
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold leading-tight">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-pale">{item.text}</p>
                {item.source && <p className="mt-3 text-xs text-pale">{item.source}</p>}
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
