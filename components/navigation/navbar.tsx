'use client'

import { useState, useEffect, useCallback } from 'react'
import { Menu, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navLinks } from '@/lib/data'
import { MegaMenu } from './mega-menu'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const toggleMenu = useCallback(() => setMenuOpen((o) => !o), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const isDark = scrolled && !menuOpen

  return (
    <>
      <header
        data-scrolled={isDark}
        className={cn(
          'fixed top-0 z-50 w-full h-18 flex items-center justify-between',
          'px-5 md:px-10 xl:px-16',
          'transition-all duration-slow ease-smooth',
          isDark
            ? 'bg-gray-950 text-white'
            : 'bg-white text-text-primary',
          menuOpen && 'bg-white text-text-primary'
        )}
      >
        {/* Left: menu toggle + logo */}
        <div className="flex items-center gap-4">
          <button
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={toggleMenu}
            className="p-2 -ml-2 hover:text-accent transition-colors duration-fast"
          >
            {menuOpen ? (
              <X className="w-6 h-6" strokeWidth={1.5} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            )}
          </button>
          <a href="/" className="flex items-center" onClick={closeMenu}>
            <span className="font-serif text-[1.5rem] leading-none tracking-tight">
              LogiStack
            </span>
          </a>
        </div>

        {/* Center: desktop nav links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'font-sans text-label-lg uppercase tracking-[0.06em]',
                'hover:text-accent transition-colors duration-fast'
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: search + login */}
        <div className="flex items-center gap-3">
          <button
            aria-label="Search"
            className="p-2 hover:text-accent transition-colors duration-fast"
          >
            <Search className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <a
            href="/login"
            className={cn(
              'hidden sm:inline-flex items-center',
              'font-sans text-label-lg uppercase tracking-[0.06em]',
              'px-4 py-2 rounded-button border border-current',
              'hover:bg-accent hover:border-accent hover:text-black',
              'transition-all duration-fast'
            )}
          >
            Log In
          </a>
        </div>
      </header>

      {/* Mega Menu */}
      <MegaMenu open={menuOpen} onClose={closeMenu} />
    </>
  )
}
