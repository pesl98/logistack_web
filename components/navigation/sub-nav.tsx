'use client'

import { cn } from '@/lib/utils'

type SubNavLink = {
  label: string
  href: string
  active?: boolean
}

type SubNavProps = {
  prefix?: string
  links: SubNavLink[]
  className?: string
}

export function SubNav({ prefix, links, className }: SubNavProps) {
  return (
    <div
      className={cn(
        'sticky top-18 z-30 h-12 bg-gray-950/95 backdrop-blur-sm',
        className
      )}
    >
      <div className="container-wide h-full flex items-center gap-1 overflow-x-auto scrollbar-hide">
        {prefix && (
          <span className="font-sans text-label-md uppercase text-white/50 mr-4 shrink-0">
            {prefix}:
          </span>
        )}
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={cn(
              'font-sans text-label-lg uppercase shrink-0',
              'px-3 py-1.5 transition-colors duration-fast',
              link.active
                ? 'text-white border-b-2 border-accent'
                : 'text-white/60 hover:text-white/90'
            )}
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  )
}
