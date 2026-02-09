'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { megaMenuSections, megaMenuFeatured } from '@/lib/data'
import { ButtonLink } from '@/components/ui/button'

type MegaMenuProps = {
  open: boolean
  onClose: () => void
}

export function MegaMenu({ open, onClose }: MegaMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    if (open) {
      document.addEventListener('keydown', handleKeyDown)
    }
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-black/40 transition-opacity duration-slow',
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu panel */}
      <div
        ref={menuRef}
        role="dialog"
        aria-label="Navigation menu"
        aria-hidden={!open}
        className={cn(
          'fixed top-18 left-0 right-0 z-50',
          'bg-white shadow-overlay',
          'max-h-[calc(100vh-4.5rem)] overflow-y-auto',
          'transition-all duration-slow ease-smooth',
          open
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        )}
      >
        <div className="container-wide py-8">
          {/* Search input */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" strokeWidth={1.5} />
            <input
              type="search"
              placeholder="Type to search"
              className={cn(
                'w-full h-12 pl-12 pr-4 bg-gray-50 rounded-input',
                'font-sans text-body-md text-text-primary',
                'border border-gray-200 focus:border-accent',
                'outline-none transition-colors duration-fast',
                'placeholder:text-gray-500'
              )}
            />
          </div>

          {/* Three-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1.5fr] gap-8 lg:gap-12">
            {/* Left: navigation sections */}
            <div className="space-y-8">
              {megaMenuSections.slice(0, 2).map((section) => (
                <div key={section.title}>
                  <h3 className="font-sans text-heading-sm text-text-primary mb-4">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={onClose}
                          className="font-sans text-body-md text-text-secondary hover:text-text-primary transition-colors duration-fast"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Center: more sections */}
            <div className="space-y-8 lg:border-l lg:border-gray-100 lg:pl-12">
              {megaMenuSections.slice(2).map((section) => (
                <div key={section.title}>
                  <h3 className="font-sans text-heading-sm text-text-primary mb-4">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={onClose}
                          className="font-sans text-body-md text-text-secondary hover:text-text-primary transition-colors duration-fast"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Right: featured content */}
            <div className="lg:border-l lg:border-gray-100 lg:pl-12">
              <div className="relative aspect-hero overflow-hidden mb-4">
                <Image
                  src={megaMenuFeatured.image}
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-serif text-heading-lg text-text-primary mb-2">
                {megaMenuFeatured.title}
              </h3>
              <p className="font-sans text-body-sm text-text-secondary mb-4">
                {megaMenuFeatured.description}
              </p>
              <ButtonLink
                href={megaMenuFeatured.href}
                variant="accent"
                size="sm"
                withArrow
              >
                Visit Page
              </ButtonLink>

              {/* Category links */}
              <div className="mt-6 pt-4 border-t border-gray-100">
                <span className="block font-sans text-label-md uppercase text-text-tertiary mb-3">
                  Within Featured Insights
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {megaMenuFeatured.categories.map((cat) => (
                    <a
                      key={cat.href}
                      href={cat.href}
                      onClick={onClose}
                      className="font-sans text-body-sm text-text-secondary underline hover:text-text-primary transition-colors duration-fast"
                    >
                      {cat.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
