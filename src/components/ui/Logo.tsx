import logoUrl from '@/assets/brand/monetunes-logo.png'
import { LINKS } from '@/config/site'

export function Logo() {
  return (
    <a href={LINKS.home} className="flex shrink-0 items-center" aria-label="Monetunes home">
      {/* Width and height reserve the space before the image loads. */}
      <img src={logoUrl} alt="Monetunes" width={134} height={25} className="h-[25px] w-auto" />
    </a>
  )
}
