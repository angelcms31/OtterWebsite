import { motion } from 'motion/react'
import { Flame, Lightbulb, Scale, ShieldCheck } from 'lucide-react'
import { values } from '../content'
import Reveal, { inView } from './Reveal'

const icons = [ShieldCheck, Lightbulb, Scale, Flame]

export default function Values() {
  return (
    <section id="values" className="bg-deep py-24 sm:py-28">
      <div className="wrap text-center">
        <Reveal>
          <h2 className="title">{values.title}</h2>
        </Reveal>
        <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {values.items.map((v, i) => {
            const Icon = icons[i]
            return (
              <li key={v.name} data-cursor className="group flex flex-col items-center">
                <div className="relative" style={{ perspective: 800 }}>
                  <span aria-hidden className="absolute -inset-3 rounded-full bg-glow/50 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" />
                  <motion.div
                    initial={{ rotateY: 720, y: -50, opacity: 0 }}
                    whileInView={{ rotateY: 0, y: 0, opacity: 1 }}
                    viewport={inView}
                    transition={{ duration: 1.2, delay: i * 0.09, ease: [0.2, 0.8, 0.2, 1] }}
                    className="relative grid h-40 w-40 place-items-center rounded-full border-4 border-pale bg-gradient-to-br from-glow to-navy"
                  >
                    <span aria-hidden className="absolute inset-2 rounded-full border-2 border-dashed border-pale/50" />
                    <Icon aria-hidden size={54} strokeWidth={1.6} />
                  </motion.div>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold">{v.name}</h3>
                <p className="mt-2 max-w-[28ch] text-[15px] leading-relaxed text-pale">{v.text}</p>
              </li>
            )
          })}
        </ul>
        <p className="mt-14 text-pale">{values.caption}</p>
      </div>
    </section>
  )
}
