import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Joins class names and resolves Tailwind conflicts, so a later class wins:
 * cn('rounded-full', 'rounded-xl') -> 'rounded-xl'.
 */
export function cn(...classes: ClassValue[]): string {
  return twMerge(clsx(classes))
}
