import { useState } from 'react'
import { ImageIcon } from 'lucide-react'

type Props = {
  src: string
  alt: string
  /** Placeholder text for decorative images, where alt is empty. */
  label?: string
  /** Sizes the box. The image and its placeholder both fill it. */
  className?: string
  fit?: 'cover' | 'contain'
  eager?: boolean
}

/** Image that turns into a labelled placeholder when the file is not there yet. */
export default function Asset({ src, alt, label = alt, className = '', fit = 'cover', eager }: Props) {
  const [state, setState] = useState<'loading' | 'ok' | 'missing'>('loading')

  const corners = className.includes('rounded') ? '' : 'rounded-[inherit]'

  if (state === 'missing') {
    return (
      <div
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden ${corners} border border-dashed border-pale/30 bg-gradient-to-b from-navy to-deep p-3 text-center text-pale ${className}`}
      >
        <ImageIcon size={20} aria-hidden />
        <span className="max-w-full break-words text-xs leading-snug">{label}</span>
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden ${corners} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        onLoad={() => setState('ok')}
        onError={() => setState('missing')}
        className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${state === 'ok' ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}
