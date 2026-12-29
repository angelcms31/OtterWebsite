import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { contact } from '../content'
import { useReduced } from '../lib/useMediaQuery'
import Faqs from './Faqs'
import Reveal from './Reveal'
import SocialIcon from './SocialIcon'

const viberNumber = contact.viber.number.replace(/[^\d+]/g, '')
/** Direct ways to reach the team, shown as buttons above the social icons. */
const services = [
  { platform: 'Messenger', label: contact.messenger.label, href: contact.messenger.href },
  ...(viberNumber
    ? [{ platform: 'Viber', label: contact.viber.label, href: `viber://chat?number=${encodeURIComponent(viberNumber)}` }]
    : []),
  { platform: 'Email', label: contact.emailLabel, href: `mailto:${contact.email}` },
]
const socials = contact.socials.map((s) => ({ ...s, label: `${s.platform}: ${s.handle}` }))

function Countdown() {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref)
  const reduced = useReduced()
  const [n, setN] = useState(9)
  useEffect(() => {
    if (!visible || reduced) return
    const id = setInterval(() => setN((v) => (v === 0 ? 9 : v - 1)), 1000)
    return () => clearInterval(id)
  }, [visible, reduced])
  return (
    <span ref={ref} aria-hidden className="inline-block w-[1em] font-arcade text-4xl text-white">
      <motion.span
        key={n}
        className="inline-block will-change-transform"
        initial={{ scale: 1.35, opacity: 0.4 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {n}
      </motion.span>
    </span>
  )
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_100%,rgba(30,75,210,.65),transparent_62%)] py-16 sm:py-28"
    >
      <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <Reveal>
          <h2 className="font-display text-[clamp(2.6rem,13.5vw,3.4rem)] sm:text-[clamp(3.4rem,7vw,6.25rem)] font-bold leading-none tracking-tight">
            {contact.title}
          </h2>
          <p aria-hidden className="mt-6 flex items-center gap-7">
            <span className="blink font-arcade text-xl text-ice">{contact.yes}</span>
            <Countdown />
          </p>
          <p className="mt-7 max-w-[36ch] text-xl leading-relaxed">{contact.copy}</p>
          <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {services.map(({ platform, label, href }) => (
              <li key={platform}>
                <a
                  href={href}
                  {...(platform === 'Messenger' && { target: '_blank', rel: 'noreferrer' })}
                  className={`${platform === 'Messenger' ? 'btn-white' : 'btn-outline'} w-full gap-3 sm:w-auto`}
                >
                  <SocialIcon platform={platform} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-3 max-[359px]:max-w-[180px]">
            {socials.map(({ platform, href, label }) => (
              <li key={platform}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-12 w-12 place-items-center rounded-full border border-pale/30 bg-night transition-colors duration-150 hover:border-ice hover:bg-ice hover:text-night"
                >
                  <SocialIcon platform={platform} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal index={1}>
          <Faqs />
        </Reveal>
      </div>
    </section>
  )
}
