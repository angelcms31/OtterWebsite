import { useEffect, useRef, useState, type FormEvent } from 'react'
import { motion, useInView } from 'motion/react'
import { contact } from '../content'
import { lockScroll } from '../lib/scroll'
import { useReduced } from '../lib/useMediaQuery'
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

/** Shows the visitor what they wrote before it goes out. */
function Confirm({ data, onSend, onBack }: { data: FormData; onSend: () => void; onBack: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    lockScroll(true)
    return () => {
      lockScroll(false)
      dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-labelledby="confirm-title"
      onCancel={(e) => {
        e.preventDefault()
        onBack()
      }}
      className="m-auto max-h-[90dvh] w-[min(92vw,480px)] overflow-y-auto rounded-2xl border border-pale/25 bg-deep p-6 text-white backdrop:bg-night/90 sm:p-8"
    >
      <h3 id="confirm-title" className="font-display text-3xl font-bold">
        {contact.confirm.title}
      </h3>
      <dl className="mt-5 grid gap-4">
        {['Name', 'Email', 'Message'].map((label) => (
          <div key={label} className="min-w-0">
            <dt className="text-sm text-pale">{label}</dt>
            <dd className="mt-1 max-h-48 overflow-y-auto whitespace-pre-wrap break-words">{String(data.get(label.toLowerCase()))}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row-reverse">
        <button type="button" autoFocus onClick={onSend} className="btn-white sm:flex-1">
          {contact.submit}
        </button>
        <button type="button" onClick={onBack} className="btn-outline sm:flex-1">
          {contact.confirm.back}
        </button>
      </div>
    </dialog>
  )
}

export default function Contact() {
  const form = useRef<HTMLFormElement>(null)
  const [draft, setDraft] = useState<FormData | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mail' | 'error'>('idle')

  const review = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('idle')
    setDraft(new FormData(e.currentTarget))
  }

  const send = async (data: FormData) => {
    setDraft(null)
    if (endpoint) {
      setStatus('sending')
      try {
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        if (!res.ok) throw new Error(String(res.status))
        form.current?.reset()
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
          <form ref={form} onSubmit={review} className="glass grid gap-5 p-6 sm:p-8">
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
              className="min-h-14 rounded-xl bg-white text-lg font-semibold text-night shadow-[0_6px_0_#3d6dff] transition-colors duration-150 enabled:hover:bg-royal enabled:hover:text-white disabled:opacity-60"
            >
              {contact.submit}
            </motion.button>
            <p role="status" className="min-h-6 text-sm text-pale">
              {message}
            </p>
          </form>
        </Reveal>
      </div>
      {draft && <Confirm data={draft} onSend={() => send(draft)} onBack={() => setDraft(null)} />}
    </section>
  )
}
