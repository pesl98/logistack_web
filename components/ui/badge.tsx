import { cn } from '@/lib/utils'

const variants = {
  default: 'bg-accent text-black',
  muted: 'bg-accent-muted text-accent-text',
  outline: 'bg-transparent text-text-primary border border-gray-200',
  dark: 'bg-gray-900 text-white',
} as const

type BadgeProps = {
  variant?: keyof typeof variants
  className?: string
  children: React.ReactNode
}

export function Badge({ variant = 'default', className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1.5 rounded-badge',
        'font-sans text-label-md uppercase whitespace-nowrap',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
