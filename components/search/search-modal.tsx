'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type SearchModalProps = {
  open: boolean
  onClose: () => void
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (open) {
      inputRef.current?.focus()
    } else {
      setQuery('')
    }
  }, [open])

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
          'fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm',
          'transition-opacity duration-base',
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-label="Search"
        aria-hidden={!open}
        className={cn(
          'fixed inset-x-0 top-0 z-[70] flex justify-center pt-24 px-5',
          'transition-all duration-base',
          open
            ? 'opacity-100 scale-100'
            : 'opacity-0 scale-[0.98] pointer-events-none'
        )}
      >
        <div className="w-full max-w-2xl bg-white rounded-input shadow-overlay">
          <div className="relative flex items-center">
            <Search
              className="absolute left-6 w-5 h-5 text-gray-500"
              strokeWidth={1.5}
            />
            <input
              ref={inputRef}
              type="search"
              placeholder="Search insights, topics, people..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={cn(
                'w-full h-14 pl-14 pr-12 font-sans text-body-lg',
                'text-text-primary placeholder:text-gray-500',
                'border-none outline-none bg-transparent',
                'rounded-input'
              )}
            />
            <button
              onClick={onClose}
              aria-label="Close search"
              className="absolute right-4 p-1 text-gray-500 hover:text-text-primary transition-colors duration-fast"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Results placeholder */}
          {query.length > 0 && (
            <div className="max-h-96 overflow-y-auto border-t border-gray-100">
              <div className="px-6 py-8 text-center">
                <p className="font-sans text-body-sm text-text-tertiary">
                  Search results for &ldquo;{query}&rdquo; will appear here.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
