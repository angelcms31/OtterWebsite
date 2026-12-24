import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

let lenis: Lenis | null = null

// The navbar gap comes from scroll-margin-top in index.css, which Lenis already respects.
export function startSmoothScroll() {
  lenis = new Lenis({ autoRaf: true, anchors: true })
  return () => {
    lenis?.destroy()
    lenis = null
  }
}

export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop()
  else lenis?.start()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

const PLACE_KEY = 'oss-scroll'

/**
 * Puts the visitor in the right spot once every section is on the page. The browser can't do it alone,
 * because the page is still short when it tries.
 */
export function restorePlace() {
  const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  if (visit && visit.type !== 'navigate') {
    window.scrollTo({ top: Number(sessionStorage.getItem(PLACE_KEY)), behavior: 'instant' })
  } else if (location.hash) {
    // A shared link like /#contact, or a menu tap made while the sections were loading.
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }
  const save = () => sessionStorage.setItem(PLACE_KEY, String(window.scrollY))
  window.addEventListener('pagehide', save)
  return () => window.removeEventListener('pagehide', save)
}
