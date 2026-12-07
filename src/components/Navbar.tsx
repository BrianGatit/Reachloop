import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'
import { useEarlyAccess } from '../hooks/useEarlyAccess'
import { Button } from './ui/Button'
import { Logo } from './ui/Logo'

const sectionIds = navLinks.map((l) => l.href.slice(1))

export function Navbar() {
  const { open } = useEarlyAccess()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const { scrollY, scrollYProgress } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 12))
  const light = !scrolled && !menuOpen

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setMenuOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`transition-all duration-500 ${
          scrolled || menuOpen
            ? 'border-b border-white/[0.07] bg-ink/95 backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent'
        }`}
        data-tone={light ? 'light' : 'dark'}
      >
        <nav className="container-x flex h-[72px] items-center justify-between gap-6" aria-label="Main">
          <a href="#top" className="rounded-lg" aria-label="ReachLoop home" onClick={() => setMenuOpen(false)}>
            <Logo tone={light ? 'light' : 'dark'} />
          </a>

          <ul
            className={`hidden items-center gap-1 rounded-full border p-1 transition-colors lg:flex ${
              light ? 'border-slate-200 bg-white' : 'border-white/[0.07] bg-white/[0.03]'
            }`}
          >
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1)
              return (
                <li key={link.href} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.08]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <a
                    href={link.href}
                    className={`relative block rounded-full px-4 py-1.5 text-sm transition-colors ${
                      isActive ? 'text-white' : light ? 'text-slate-600 hover:text-ink' : 'text-muted hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <Button variant="ghost" size="sm" onClick={() => open({ kind: 'signin' })} className={light ? '!text-slate-700 hover:!text-ink' : ''}>
              Log In
            </Button>
            <Button size="sm" onClick={() => open({ kind: 'start' })}>
              Get Started
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>

          <button
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              light ? 'border-slate-200 bg-white text-ink' : 'border-white/10 bg-white/[0.04] text-white'
            }`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'x' : 'menu'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </nav>

        {/* reading progress */}
        <motion.div
          className="h-px origin-left bg-mint"
          style={{ scaleX: scrollYProgress, opacity: scrolled ? 0.7 : 0 }}
        />
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 top-[73px] bottom-0 overflow-y-auto bg-ink/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.ul
              className="container-x relative flex flex-col pt-6"
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
            >
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                  className="border-b border-white/[0.06]"
                >
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-5 text-[1.7rem] font-medium tracking-[-0.03em]"
                  >
                    {link.label}
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
              <motion.li
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                className="mt-8 grid grid-cols-2 gap-3 pb-10"
              >
                <Button
                  variant="secondary"
                  onClick={() => {
                    setMenuOpen(false)
                    open({ kind: 'signin' })
                  }}
                >
                  Log In
                </Button>
                <Button
                  onClick={() => {
                    setMenuOpen(false)
                    open({ kind: 'start' })
                  }}
                >
                  Get Started
                </Button>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
