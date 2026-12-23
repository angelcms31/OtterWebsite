import { motion } from 'motion/react'
import { brand, partner } from '../content'
import Asset from './Asset'
import { LogoMark } from './Logo'
import Reveal from './Reveal'

const tile = 'h-[min(36vw,9rem)] w-[min(36vw,9rem)] overflow-hidden rounded-3xl shadow-glow sm:h-60 sm:w-60'
const slide = { type: 'spring', stiffness: 110, damping: 15 } as const
const from = (x: number) => ({ hide: { x, opacity: 0 }, show: { x: 0, opacity: 1, transition: slide } })

/** Two logos slide in from each side, then a beam of light links them. */
export default function Partner() {
  return (
    <section id="partner" className="overflow-hidden py-16 sm:py-28">
      <div className="wrap flex flex-col items-center text-center">
        {/* The row is watched, not the logos: on phones they start outside the screen. */}
        <motion.div className="flex items-center" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
          <motion.div variants={from(-140)}>
            <div className={`${tile} grid place-items-center border border-glow bg-deep`}>
              <LogoMark alt={`${brand.name} logo`} className="h-[68%] w-[68%]" />
            </div>
          </motion.div>
          <div aria-hidden className="relative h-1 w-10 sm:w-28">
            <motion.span
              className="absolute inset-0 bg-white shadow-[0_0_18px_4px_#3d6dff]"
              variants={{ hide: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.35, delay: 0.55, ease: 'easeOut' } } }}
            />
            <motion.span
              className="absolute left-1/2 top-1/2 -ml-10 -mt-10 h-20 w-20 rounded-full bg-[radial-gradient(closest-side,#fff,rgba(61,109,255,.7)_45%,transparent)]"
              variants={{
                hide: { scale: 0, opacity: 0 },
                show: { scale: [0, 1.8, 0.6], opacity: [0, 1, 0.8], transition: { duration: 0.7, delay: 0.75 } },
              }}
            />
          </div>
          <motion.div variants={from(140)}>
            <a
              href={partner.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${partner.name} on Facebook`}
              className="block rounded-3xl transition-transform duration-200 hover:-translate-y-1.5"
            >
              <Asset src={partner.logo} alt="" className={`${tile} bg-white`} />
            </a>
          </motion.div>
        </motion.div>
        <Reveal className="mt-10">
          <p className="arcade text-pale">{partner.label}</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.6rem)] font-bold leading-[1.05]">{partner.title}</h2>
          <p className="mt-3 text-lg text-pale">{partner.text}</p>
        </Reveal>
      </div>
    </section>
  )
}
