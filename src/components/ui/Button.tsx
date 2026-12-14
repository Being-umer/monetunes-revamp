import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type ButtonVariant = 'brand' | 'light' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonStyleOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

const BASE_STYLES =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold ' +
  'transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[0.97] ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ' +
  'disabled:pointer-events-none disabled:opacity-70'

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  // Red with a soft glow underneath and a 1px top highlight, so it looks lit.
  brand:
    'bg-brand text-white hover:bg-brand-press ' +
    'shadow-[0_10px_30px_-10px_hsl(var(--accent-brand)/0.8),inset_0_1px_0_rgb(255_255_255/0.2)]',
  light: 'bg-white text-neutral-950 hover:bg-white/90',
  ghost: 'font-medium text-white/75 hover:bg-white/10 hover:text-white',
}

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-[13px]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-sm',
}

/** Class list for anything that should look like a button (also used by links). */
export function buttonStyles({ variant = 'brand', size = 'md', className }: ButtonStyleOptions = {}) {
  return cn(BASE_STYLES, VARIANT_STYLES[variant], SIZE_STYLES[size], className)
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyleOptions

export function Button({ variant, size, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & ButtonStyleOptions

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <a className={buttonStyles({ variant, size, className })} {...props} />
}
