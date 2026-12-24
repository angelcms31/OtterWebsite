import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { startSmoothScroll } from './lib/scroll'
import { useLite, useReduced } from './lib/useMediaQuery'
import Cursor from './components/Cursor'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import SecretOtter from './components/SecretOtter'

// The request starts right away, while the loader is still on screen.
const sections = import('./components/Sections')
const Sections = lazy(() => sections)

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
  const [complete, setComplete] = useState(false)
  const reduced = useReduced()
  const lite = useLite()

  const finishBoot = useCallback(() => {
    sessionStorage.setItem(BOOT_KEY, '1')
    setReady(true)
  }, [])

  const finishPage = useCallback(() => setComplete(true), [])

  // Phones already scroll smoothly on their own.
  useEffect(() => (reduced || lite ? undefined : startSmoothScroll()), [reduced, lite])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="btn-white fixed left-4 top-3 z-[70] -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <AnimatePresence>{!ready && <Loader key="loader" onDone={finishBoot} />}</AnimatePresence>
      <Navbar complete={complete} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero ready={ready} fromLoader={boots} />
        <Suspense fallback={null}>
          <Sections onReady={finishPage} />
        </Suspense>
      </main>
      {complete && <Footer />}
      <SecretOtter />
      <Cursor />
    </MotionConfig>
  )
}
