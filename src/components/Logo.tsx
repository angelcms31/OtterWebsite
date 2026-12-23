import { brand } from '../content'

export function LogoMark({ className, alt = '' }: { className: string; alt?: string }) {
  return <img src={brand.logo} alt={alt} width={512} height={512} draggable={false} className={className} />
}

/** Round logo plus wordmark. `full` adds the "Software Development Services" line. */
export default function Logo({ full }: { full?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className={full ? 'h-14 w-14' : 'h-10 w-10'} />
      <img
        src={full ? brand.wordmarkFull : brand.wordmark}
        alt={brand.name}
        width={full ? 900 : 640}
        height={full ? 100 : 32}
        className={`h-auto ${full ? 'w-[230px] sm:w-[260px]' : 'w-[150px] min-[375px]:w-[185px]'}`}
      />
    </span>
  )
}
