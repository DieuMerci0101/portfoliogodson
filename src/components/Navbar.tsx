import { AnimatePresence, motion } from 'framer-motion'
import { Code2, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks } from '../data/profile'
import { EASE } from '../lib/motion'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#top')

  useEffect(() => {
    function onScroll() {
      const marker = window.scrollY + 140
      let current = '#top'

      for (const link of navLinks) {
        const target = document.querySelector(link.href)
        if (target && target.getBoundingClientRect().top + window.scrollY <= marker) {
          current = link.href
        }
      }

      setActive(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/95 shadow-[0_10px_30px_-24px_rgba(17,17,17,0.6)] backdrop-blur-md">
      <div aria-hidden="true" className="h-[3px] bg-accent" />

      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-2.5"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-accent text-paper shadow-[0_8px_18px_-10px_rgba(196,85,47,0.9)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            <Code2 className="size-5" strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg font-bold tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent md:text-xl">
            Godson<span className="text-accent group-hover:text-ink">Dev</span>
          </span>
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-7 md:flex lg:gap-9">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? 'page' : undefined}
              className={`group relative py-2 text-[15px] font-semibold transition-colors duration-300 ${
                active === link.href ? 'text-accent' : 'text-ink/75 hover:text-accent'
              }`}
            >
              {link.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] origin-left rounded-full bg-accent transition-transform duration-300 group-hover:scale-x-100 ${
                  active === link.href ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          className="grid size-11 place-items-center rounded-full border-2 border-ink/15 bg-paper-soft text-ink transition-all duration-300 hover:border-ink hover:bg-ink hover:text-paper md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            aria-label="Navigation mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="border-t border-line bg-paper px-5 pb-6 pt-2 shadow-[0_20px_40px_-30px_rgba(17,17,17,0.6)] md:hidden"
          >
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`border-b border-line py-3.5 text-lg font-semibold transition-colors duration-300 last:border-b-0 hover:text-accent ${
                    active === link.href ? 'text-accent' : 'text-ink'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
