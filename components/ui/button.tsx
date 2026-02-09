import { cn } from '@/lib/utils'
import { ArrowRight } from 'lucide-react'

const variants = {
  accent:
    'bg-accent text-black hover:bg-accent-hover hover:-translate-y-px',
  outline:
    'bg-transparent text-current border border-current hover:bg-accent hover:border-accent hover:text-black',
  ghost: 'bg-transparent text-current hover:bg-gray-100',
  dark: 'bg-gray-950 text-white hover:bg-gray-800',
} as const

const sizes = {
  default: 'px-6 py-3 text-label-lg',
  lg: 'px-8 py-4 text-label-lg',
  sm: 'px-4 py-2 text-label-md',
} as const

type ButtonProps = {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  withArrow?: boolean
  className?: string
  children: React.ReactNode
} & React.ButtonHTMLAttributes<HTMLButtonElement>

export function Button({
  variant = 'accent',
  size = 'default',
  withArrow = false,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2',
        'rounded-button min-w-[120px]',
        'font-sans uppercase tracking-[0.06em]',
        'transition-all duration-fast',
        'focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-accent focus-visible:ring-offset-2',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
      {withArrow && <ArrowRight className="w-4 h-4" strokeWidth={1.5} />}
    </button>
  )
}

type ButtonLinkProps = {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  withArrow?: boolean
  className?: string
  children: React.ReactNode
  href: string
}

export function ButtonLink({
  variant = 'accent',
  size = 'default',
  withArrow = false,
  className,
  children,
  href,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex items-center justify-center gap-2',
        'rounded-button min-w-[120px]',
        'font-sans uppercase tracking-[0.06em]',
        'transition-all duration-fast',
        'focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-accent focus-visible:ring-offset-2',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
      {withArrow && <ArrowRight className="w-4 h-4" strokeWidth={1.5} />}
    </a>
  )
}
