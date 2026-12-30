import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView } from 'motion/react'
import { Check, Copy } from 'lucide-react'
import { contact } from '../content'
import { useReduced } from '../lib/useMediaQuery'
import Faqs from './Faqs'
import Reveal from './Reveal'
import SocialIcon from './SocialIcon'

/** Buttons that show an address on the page instead of opening an app. */
const addresses = [
  { platform: 'Viber', label: contact.viber.label, text: contact.viber.number },
  { platform: 'Email', label: contact.emailLabel, text: contact.email },
].filter((a) => a.text)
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

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      // Copying can be blocked by the browser. The address is still on screen.
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Copied' : 'Copy'}
      className="grid h-[46px] w-11 place-items-center rounded-full transition-colors duration-150 hover:bg-night/15"
    >
      {copied ? <Check aria-hidden size={18} /> : <Copy aria-hidden size={18} />}
    </button>
  )
}

/** Slides its content open and closed sideways. `phone` keeps it open on phones, where the buttons are stacked. */
function Slide({ show, phone, children }: { show: boolean; phone?: boolean; children: ReactNode }) {
  const closed = phone ? 'grid-cols-[1fr] sm:grid-cols-[0fr] sm:opacity-0' : 'grid-cols-[0fr] opacity-0'
  return (
    <span inert={!show} className={`grid transition-[grid-template-columns,opacity] duration-300 ease-out motion-reduce:transition-none ${show ? 'grid-cols-[1fr]' : closed}`}>
      <span className="min-w-0 overflow-hidden whitespace-nowrap">{children}</span>
    </span>
  )
}

/**
 * The Facebook page opens directly. Viber and email turn into their address when pressed,
 * and the other one shrinks to its icon so everything stays on one line.
 */
function Services() {
  const [open, setOpen] = useState('')
  return (
    <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <li>
        <a href={contact.messenger.href} target="_blank" rel="noreferrer" className="btn-white w-full gap-3 sm:w-auto">
          <SocialIcon platform="Messenger" />
          {contact.messenger.label}
        </a>
      </li>
      {addresses.map(({ platform, label, text }) => {
        const on = platform === open
        const small = open !== '' && !on
        return (
          <li
            key={platform}
            className={`flex justify-center rounded-full border text-[15px] font-medium max-[359px]:text-sm transition-colors duration-150 ${
              on ? 'border-ice bg-ice text-night' : 'border-pale/45 text-white hover:border-ice hover:bg-ice hover:text-night'
            }`}
          >
            <button
              type="button"
              aria-expanded={on}
              aria-label={on ? `${label}: ${text}` : label}
              onClick={() => setOpen(on ? '' : platform)}
              className={`flex h-[46px] items-center justify-center rounded-full transition-[padding] duration-300 ease-out motion-reduce:transition-none ${
                on ? 'pl-5 pr-1 max-[359px]:pl-3' : small ? 'w-full px-6 sm:w-auto sm:px-[13px]' : 'w-full px-6 sm:w-auto'
              }`}
            >
              <SocialIcon platform={platform} />
              <Slide show={!on && !small} phone={small}>
                <span className="pl-3">{label}</span>
              </Slide>
              <Slide show={on}>
                <span className="pl-3">{text}</span>
              </Slide>
            </button>
            <Slide show={on}>
              <CopyButton text={text} />
            </Slide>
          </li>
        )
      })}
    </ul>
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
          <Services />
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
