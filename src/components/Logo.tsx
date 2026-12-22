import { useState } from 'react'
import { brand } from '../content'

/** Round logo plus wordmark. Falls back to set type until the files are added. */
export default function Logo() {
  const [mark, setMark] = useState(true)
  const [word, setWord] = useState(true)
  return (
    <span className="flex items-center gap-2.5">
      {mark ? (
        <img src={brand.logo} alt="" width={36} height={36} className="h-9 w-9" onError={() => setMark(false)} />
      ) : (
        <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full border border-glow bg-navy text-[11px] font-semibold">
          OSS
        </span>
      )}
      {word ? (
        <img src={brand.wordmark} alt={brand.name} className="h-6 w-auto max-w-[170px]" onError={() => setWord(false)} />
      ) : (
        <span className="whitespace-nowrap text-sm font-semibold">{brand.name}</span>
      )}
    </span>
  )
}
