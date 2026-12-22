import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { marquees } from './content'
import { startSmoothScroll } from './lib/scroll'
import { useReduced } from './lib/useMediaQuery'
import Camp from './components/Camp'
import Contact from './components/Contact'
import Cursor from './components/Cursor'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Loader from './components/Loader'
import Marquee from './components/Marquee'
import Navbar from './components/Navbar'
import Partners from './components/Partners'
import PowerUps from './components/PowerUps'
import Products from './components/Products'
import Reach from './components/Reach'
import SecretOtter from './components/SecretOtter'
import Story from './components/Story'
import Team from './components/Team'
import Values from './components/Values'

const BOOT_KEY = 'oss-booted'

function shouldBoot() {
  try {
    return !sessionStorage.getItem(BOOT_KEY) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

export default function App() {
  const [boots] = useState(shouldBoot)
  const [ready, setReady] = useState(!boots)
  const reduced = useReduced()

  const finishBoot = useCallback(() => {
    sessionStorage.setItem(BOOT_KEY, '1')
    setReady(true)
  }, [])

  useEffect(() => (reduced ? undefined : startSmoothScroll()), [reduced])

  // Sections render on the client, so a shared link like /#contact needs a nudge.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="btn-white fixed left-4 top-3 z-[70] -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <AnimatePresence>{!ready && <Loader key="loader" onDone={finishBoot} />}</AnimatePresence>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero ready={ready} fromLoader={boots} />
        <Marquee words={marquees.first} />
        <Story />
        <Team />
        <Marquee words={marquees.second} direction={-1} />
        <Products />
        <Reach />
        <PowerUps />
        <Values />
        <Camp />
        <Partners />
        <Contact />
      </main>
      <Footer />
      <SecretOtter />
      <Cursor />
    </MotionConfig>
  )
}
