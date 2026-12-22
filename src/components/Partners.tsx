import { partners } from '../content'
import Asset from './Asset'
import Reveal from './Reveal'

type Item = { name: string; logo: string }

function PartnerLogo({ item, className }: { item: Item; className: string }) {
  return (
    <div data-cursor className={`group relative rounded-2xl ${className}`}>
      <Asset src={item.logo} alt={`${item.name} logo`} fit="contain" className="h-full w-full grayscale" />
      <div aria-hidden className="absolute inset-0 rounded-2xl bg-night opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <Asset src={item.logo} alt="" label={`${item.name} logo`} fit="contain" className="h-full w-full" />
      </div>
    </div>
  )
}

export default function Partners() {
  return (
    <section id="partners" className="py-24">
      <div className="wrap">
        <h2 className="sr-only">Partners and sponsors</h2>
        <div className="grid gap-14 md:grid-cols-2">
          <Reveal className="flex flex-col items-center">
            <h3 className="arcade text-pale">{partners.community.label}</h3>
            <div className="relative mt-7">
              <span aria-hidden className="breathe absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(61,109,255,.6),transparent)]" />
              {partners.community.items.map((p) => (
                <PartnerLogo key={p.name} item={p} className="h-36 w-64" />
              ))}
            </div>
          </Reveal>
          <Reveal index={1} className="flex flex-col items-center">
            <h3 className="arcade text-pale">{partners.sponsors.label}</h3>
            <div className="mt-7 flex gap-4">
              {partners.sponsors.items.map((p) => (
                <PartnerLogo key={p.name} item={p} className="h-36 w-40 sm:w-52 md:w-40 lg:w-52" />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
