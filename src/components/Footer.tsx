import { brand, footer, nav } from '../content'
import { LogoMark } from './Logo'
import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer className="border-t border-pale/15 bg-night py-14 sm:py-20">
      <Reveal className="wrap flex flex-col items-center text-center">
        <LogoMark className="h-24 w-24 sm:h-28 sm:w-28" />
        <img src={brand.wordmark} alt={brand.name} width={640} height={32} loading="lazy" className="mt-6 h-auto w-full max-w-[290px] sm:max-w-[460px]" />
        <ul className="mt-8 flex max-w-[330px] flex-wrap justify-center gap-x-7 sm:mt-10 sm:max-w-none sm:gap-x-9">
          {nav.links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="block py-2.5 text-pale transition-colors duration-150 hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-7 text-sm leading-relaxed text-pale/80 sm:mt-8">
          <span className="block sm:inline">{footer.copyright}</span>
          <span className="hidden sm:inline"> · </span>
          <span className="block sm:inline">{footer.legal}</span>
        </p>
      </Reveal>
    </footer>
  )
}
