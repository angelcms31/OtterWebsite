import { contact, footer, nav } from '../content'
import Logo from './Logo'
import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer className="border-t border-pale/15 bg-night py-12">
      <Reveal className="wrap flex flex-col gap-9">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <Logo full />
          </div>
          <div className="flex flex-col gap-3 lg:items-end lg:gap-1">
            <ul className="flex flex-wrap gap-x-5 text-sm sm:gap-x-6">
              {nav.links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="block py-3 text-pale lg:py-2 hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-x-5 text-sm sm:gap-x-6">
              {contact.socials.map((s) => (
                <li key={s.platform}>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noreferrer" className="block py-3 text-pale lg:py-2 hover:text-white">
                      {s.platform}
                    </a>
                  ) : (
                    <span className="block py-3 text-pale lg:py-2">{s.platform}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-pale/10 pt-6 text-sm text-pale md:flex-row md:justify-between">
          <p>{footer.legal}</p>
          <p>{footer.copyright}</p>
        </div>
      </Reveal>
    </footer>
  )
}
