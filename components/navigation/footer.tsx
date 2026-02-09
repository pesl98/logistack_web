import { Linkedin, Twitter, Youtube, Instagram } from 'lucide-react'
import { footerSections } from '@/lib/data'

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Instagram, href: '#', label: 'Instagram' },
]

export function Footer() {
  return (
    <footer className="bg-gray-950 text-white/70">
      <div className="container-wide py-16 md:py-20">
        {/* Logo */}
        <div className="mb-12">
          <span className="font-serif text-[2rem] leading-none text-white tracking-tight">
            LogiStack
          </span>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-sans text-heading-sm text-white mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="font-sans text-body-sm text-white/60 hover:text-white transition-colors duration-fast"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-sans text-body-sm text-white/40">
            &copy; {new Date().getFullYear()} LogiStack. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="text-white/60 hover:text-accent transition-colors duration-fast"
              >
                <social.icon className="w-5 h-5" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
