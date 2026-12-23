import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { nav } from '../content'
import Logo from './Logo'

function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -59% 0px' },
    )
    nav.links.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return active
}

export default function Navbar() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(() => window.scrollY > 40)
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 40))

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden
        className={`absolute inset-0 border-b border-pale/15 bg-night/75 backdrop-blur-lg transition-opacity duration-300 ${solid || open ? 'opacity-100' : 'opacity-0'}`}
      />
      <nav aria-label="Main" className="relative mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" className="shrink-0 rounded-lg py-1">
          <Logo />
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`relative block whitespace-nowrap px-2.5 py-3 text-sm xl:px-3.5 ${active === id ? 'text-white' : 'text-pale hover:text-white'}`}
              >
                {label}
                {active === id && (
                  <motion.span layoutId="nav-line" className="absolute inset-x-2.5 bottom-1.5 h-0.5 rounded-full bg-glow xl:inset-x-3.5" />
                )}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <a href={nav.ottermart.href} target="_blank" rel="noreferrer" className="btn-outline !min-h-11 !px-4 !text-sm">
            {nav.ottermart.label}
          </a>
          <a href="#contact" className="btn-white !min-h-11 !px-4 !text-sm">
            {nav.cta}
          </a>
        </div>
        <button
          type="button"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-pale/35 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-[72px] max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-pale/15 bg-night px-5 pb-6 lg:hidden"
          >
            <ul className="gap-x-8 [@media(max-height:480px)]:grid [@media(max-height:480px)]:grid-cols-2">
              {nav.links.map(({ id, label }) => (
                <li key={id} className="border-b border-pale/10">
                  <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-4 text-lg [@media(max-height:480px)]:py-2.5">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a href={nav.ottermart.href} target="_blank" rel="noreferrer" className="btn-outline !px-3">
                {nav.ottermart.label}
              </a>
              <a href="#contact" onClick={() => setOpen(false)} className="btn-white !px-3">
                {nav.cta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
