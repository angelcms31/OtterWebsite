import { useEffect } from 'react'
import { marquees } from '../content'
import { restorePlace } from '../lib/scroll'
import Camp from './Camp'
import Contact from './Contact'
import Marquee from './Marquee'
import Partner from './Partner'
import PowerUps from './PowerUps'
import Products from './Products'
import Reach from './Reach'
import Story from './Story'
import Team from './Team'
import Values from './Values'

/** Every section below the hero. They load as a separate file, so the hero can appear and respond sooner. */
export default function Sections({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady()
    const stopSaving = restorePlace()

    // Looping animations only run in sections that are on screen.
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.toggleAttribute('data-offscreen', !e.isIntersecting)), {
      rootMargin: '100px',
    })
    document.querySelectorAll('section').forEach((el) => io.observe(el))
    return () => {
      stopSaving()
      io.disconnect()
    }
  }, [onReady])

  return (
    <>
      <Marquee words={marquees.first} />
      <Story />
      <Team />
      <Marquee words={marquees.second} direction={-1} />
      <Products />
      <Reach />
      <PowerUps />
      <Values />
      <Camp />
      <Partner />
      <Contact />
    </>
  )
}
