import { useEffect, useRef, useState, type FormEvent } from 'react'
import { motion, useInView } from 'motion/react'
import { contact } from '../content'
import { useReduced } from '../lib/useMediaQuery'
import Reveal from './Reveal'
import SocialIcon from './SocialIcon'

const channels = [{ platform: 'Email', handle: contact.email, href: `mailto:${contact.email}` }, ...contact.socials]
const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined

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
        className="inline-block"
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
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (endpoint) {
      setStatus('sending')
      try {
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        if (!res.ok) throw new Error(String(res.status))
        form.reset()
        setStatus('sent')
      } catch {
        setStatus('error')
      }
    } else {
      const subject = encodeURIComponent(`Project inquiry from ${data.get('name')}`)
      const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`)
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
      setStatus('mail')
    }
  }

  const message = {
    idle: '',
    sending: 'Sending your message…',
    sent: 'Message sent. We’ll reply by email.',
    mail: `Your email app should open with the message ready to send. If it doesn’t, write to ${contact.email}.`,
    error: 'Your message didn’t send. Check your connection and try again.',
  }[status]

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
          <ul className="mt-8 flex flex-wrap gap-3 max-[359px]:max-w-[180px]">
            {channels.map(({ platform, handle, href }) => (
              <li key={platform} className="group relative">
                <a
                  href={href}
                  {...(platform !== 'Email' && { target: '_blank', rel: 'noreferrer' })}
                  aria-label={`${platform}: ${handle}`}
                  className="peer grid h-12 w-12 place-items-center rounded-full border border-pale/30 bg-night/50 text-white transition-transform duration-200 hover:-translate-y-1 hover:border-glow hover:bg-royal"
                >
                  <SocialIcon platform={platform} />
                </a>
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-xs text-pale opacity-0 transition-opacity duration-200 group-hover:opacity-100 peer-focus-visible:opacity-100"
                >
                  {platform}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal index={1}>
          <form onSubmit={submit} className="glass grid gap-5 p-6 sm:p-8">
            <label className="grid gap-2 text-sm">
              Name
              <input className="field" name="name" autoComplete="name" required />
            </label>
            <label className="grid gap-2 text-sm">
              Email
              <input className="field" type="email" name="email" autoComplete="email" required />
            </label>
            <label className="grid gap-2 text-sm">
              Message
              <textarea className="field min-h-36 resize-y" name="message" required />
            </label>
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileTap={{ y: 6 }}
              transition={{ duration: 0.08 }}
              className="min-h-14 rounded-xl bg-white text-lg font-semibold text-night shadow-[0_6px_0_#3d6dff] disabled:opacity-60"
            >
              {contact.submit}
            </motion.button>
            <p role="status" className="min-h-6 text-sm text-pale">
              {message}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
