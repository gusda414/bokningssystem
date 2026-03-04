/**
 * Merges class names. Use for conditional Tailwind classes.
 * @example cn('base', isActive && 'active', className)
 */
export function cn(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}
