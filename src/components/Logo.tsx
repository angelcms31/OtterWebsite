import { brand } from '../content'

export function LogoMark({ className, alt = '' }: { className: string; alt?: string }) {
  return <img src={brand.logo} alt={alt} width={512} height={512} draggable={false} className={className} />
}

/** Round logo plus wordmark, for the navbar. */
export default function Logo() {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="h-10 w-10" />
      <img
        src={brand.wordmark}
        alt={brand.name}
        width={640}
        height={32}
        className="h-auto w-[164px] min-[375px]:w-[212px] sm:w-[245px] lg:w-[212px] xl:w-[245px]"
      />
    </span>
  )
}
