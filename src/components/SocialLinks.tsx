import { useEffect, useRef, type CSSProperties } from 'react'
import SocialIcon from './SocialIcon'

type Link = {
  platform: string
  href: string
  /** Read out by screen readers, since the link itself is only an icon. */
  label: string
}

/**
 * Row of round icon links. Pointing at one slides its icon to the left and stretches it into a
 * button that shows the address. The motion is in index.css under .social-links.
 */
export default function SocialLinks({ links, align = 'start', className = '' }: { links: Link[]; align?: 'start' | 'center'; className?: string }) {
  const list = useRef<HTMLUListElement>(null)

  // CSS needs the exact width of each address to stretch the button evenly. It changes once the font loads.
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const width = Math.ceil((target as HTMLElement).offsetWidth)
        target.closest('a')?.style.setProperty('--address', `${width}px`)
      }
    })
    list.current?.querySelectorAll('.social-address').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [links.length])

  return (
    <ul ref={list} data-align={align} className={`social-links ${className}`} style={{ '--n': links.length } as CSSProperties}>
      {links.map(({ platform, href, label }, i) => (
        <li key={platform} style={{ '--i': i } as CSSProperties}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
            <span className="grid h-[46px] w-[46px] place-items-center">
              <SocialIcon platform={platform} />
            </span>
            <span aria-hidden className="social-address">
              {href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
