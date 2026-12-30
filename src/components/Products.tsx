import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowUpRight, Lock } from 'lucide-react'
import { products, type Product } from '../content'
import { useReduced } from '../lib/useMediaQuery'
import Asset from './Asset'
import Callout from './Callout'
import Reveal from './Reveal'

/** Shown in the frame while a product has no screenshot yet. */
function ComingSoon() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 bg-[radial-gradient(ellipse_at_50%_100%,rgba(30,75,210,.6),transparent_70%)]">
      <span aria-hidden className="grid h-16 w-16 place-items-center rounded-full border border-pale/50 bg-night">
        <Lock size={26} />
      </span>
      <p className="font-arcade text-sm sm:text-lg">COMING SOON</p>
    </div>
  )
}

const linkProps = (href: string) => (href.startsWith('http') ? { href, target: '_blank', rel: 'noreferrer' } : { href })

/** The product picture. When the product has a link, the whole picture opens it and the address shows below. */
function Screen({ product, glitch }: { product: Product; glitch: boolean }) {
  const shot = (alt: string) =>
    product.image ? (
      <Asset src={product.image} alt={alt} label={`${product.name} preview`} eager className="h-full w-full !rounded-none" />
    ) : (
      <ComingSoon />
    )
  const { link } = product
  const Frame = link ? 'a' : 'div'
  return (
    <Frame {...(link && linkProps(link.href))} className="group relative block rounded-2xl">
      <div aria-hidden className="breathe absolute -inset-8 rounded-full bg-[radial-gradient(closest-side,rgba(61,109,255,.55),transparent)]" />
      <div
        className={`relative aspect-[1.72] overflow-hidden rounded-2xl border-2 bg-deep shadow-glow-lg transition-colors duration-150 ${product.locked ? 'border-dashed border-pale/50' : 'border-glow group-hover:border-ice'}`}
      >
        {shot(`Screenshot of ${product.name}`)}
        {glitch &&
          [
            { x: -14, tint: 'bg-[#ff2d55]' },
            { x: 14, tint: 'bg-[#2dd9ff]' },
          ].map(({ x, tint }) => (
            <motion.div
              key={x}
              aria-hidden
              className="absolute inset-0 mix-blend-screen"
              initial={{ x, opacity: 0.85 }}
              animate={{ x: [x, -x / 2, x / 3], opacity: [0.85, 0.7, 0] }}
              transition={{ duration: 0.15, ease: 'linear' }}
            >
              {shot('')}
              <div className={`absolute inset-0 mix-blend-multiply ${tint}`} />
            </motion.div>
          ))}
      </div>
      {link && (
        <span className="relative mt-4 flex items-center justify-center gap-1.5 text-sm text-pale underline decoration-pale/40 underline-offset-4 transition-colors duration-150 group-hover:text-ice">
          {link.href.startsWith('http') ? link.href.replace(/^https?:\/\//, '') : link.label}
          {link.href.startsWith('http') && <ArrowUpRight aria-hidden size={16} />}
        </span>
      )}
    </Frame>
  )
}

export default function Products() {
  const [active, setActive] = useState(0)
  const [switched, setSwitched] = useState(false)
  const reduced = useReduced()
  const section = useRef<HTMLElement>(null)
  const near = useInView(section, { once: true, margin: '600px' })

  // Load every screenshot early, so switching tabs never shows an empty frame.
  useEffect(() => {
    if (near) products.items.forEach((p) => p.image && (new Image().src = p.image))
  }, [near])
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const hover = useRef(0)
  const product = products.items[active]

  const select = (i: number) => {
    if (i === active) return
    setSwitched(true)
    setActive(i)
  }
  // The short wait keeps the product from changing when the mouse only passes over a tab.
  const onHover = (e: PointerEvent, i: number) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(hover.current)
    hover.current = window.setTimeout(() => select(i), 120)
  }
  const onKey = (e: KeyboardEvent) => {
    const last = products.items.length - 1
    const target = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key]
    if (target === undefined) return
    e.preventDefault()
    select(target)
    tabs.current[target]?.focus()
  }

  return (
    <section ref={section} id="products" className="overflow-hidden py-16 sm:py-28">
      <div className="wrap">
        <Reveal>
          {/* More products simply add more tabs, and the grid starts a new row when one is full. */}
          <div
            role="tablist"
            aria-label="Products"
            onKeyDown={onKey}
            onPointerLeave={() => window.clearTimeout(hover.current)}
            className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-1.5 rounded-2xl border border-pale/20 bg-deep p-1.5 sm:grid-cols-[repeat(auto-fit,minmax(160px,1fr))]"
          >
            {products.items.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={i === active}
                aria-controls="product-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => select(i)}
                onPointerEnter={(e) => onHover(e, i)}
                className={`relative min-h-12 rounded-xl px-3 text-[15px] font-medium ${i === active ? 'text-white' : 'bg-navy/60 text-pale transition-colors duration-150 hover:bg-navy hover:text-white'}`}
              >
                {i === active && (
                  <motion.span
                    layoutId="product-tab"
                    className="absolute inset-0 rounded-xl bg-royal"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative inline-flex items-center gap-2">
                  {p.name}
                  {p.locked && <Lock aria-hidden size={14} />}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <div
          role="tabpanel"
          id="product-panel"
          aria-labelledby={`tab-${product.id}`}
          className="mt-9 grid items-center gap-8 md:grid-cols-2 lg:mt-12 lg:min-h-[480px] lg:grid-cols-[250px_minmax(0,1fr)_330px] lg:gap-6"
        >
          <div className="md:col-span-2 lg:col-span-1">
            <h2 className="title lg:!text-[2.9rem]">{products.title}</h2>
            <motion.div key={product.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
              <h3 className="mt-7 font-display text-2xl font-bold">{product.name}</h3>
              <p className="mt-2 leading-relaxed text-pale">{product.description}</p>
              {product.link && (
                <a {...linkProps(product.link.href)} className="btn-white mt-6">
                  {product.link.label}
                  {product.link.href.startsWith('http') && <ArrowUpRight aria-hidden size={18} />}
                </a>
              )}
            </motion.div>
          </div>
          <Screen key={product.id} product={product} glitch={switched && !reduced} />
          <div key={`callouts-${product.id}`} className="grid gap-5">
            <p className="flex items-center gap-3 lg:pl-[84px]">
              <span className="arcade text-pale">STATUS</span>
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${product.locked ? 'border-dashed border-pale/50 text-pale' : 'border-glow bg-navy'}`}
              >
                {product.locked && <Lock aria-hidden size={12} />}
                {product.status}
              </span>
            </p>
            {product.callouts.map((text, i) => (
              <Callout key={text} side="right" index={i}>
                {text}
              </Callout>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
