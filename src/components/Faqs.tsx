import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { faqs } from '../content'

/** Questions that open one at a time. */
export default function Faqs() {
  const [open, setOpen] = useState(0)

  return (
    <div className="glass p-3 sm:p-5">
      <h3 className="px-3 pb-3 pt-3 font-display text-3xl font-bold">{faqs.title}</h3>
      <ul className="divide-y divide-pale/15">
        {faqs.items.map(({ q, a }, i) => {
          const on = i === open
          return (
            <li key={q} className="py-1">
              <button
                type="button"
                id={`faq-${i}`}
                aria-expanded={on}
                aria-controls={`faq-answer-${i}`}
                onClick={() => setOpen(on ? -1 : i)}
                className="flex min-h-12 w-full items-center justify-between gap-4 rounded-xl px-3 py-3 text-left font-medium transition-colors duration-150 hover:bg-ice hover:text-night"
              >
                {q}
                <Plus aria-hidden size={20} className={`shrink-0 transition-transform duration-300 ${on ? 'rotate-45' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    id={`faq-answer-${i}`}
                    role="region"
                    aria-labelledby={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.3, 0.7, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-3 pb-4 pt-1 leading-relaxed text-pale">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
