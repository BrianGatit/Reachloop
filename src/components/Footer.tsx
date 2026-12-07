import type { ReactNode } from 'react'
import { navLinks } from '../data/content'
import { useEarlyAccess } from '../hooks/useEarlyAccess'
import { Logo } from './ui/Logo'
import { FacebookIcon, InstagramIcon, LinkedInIcon, XIcon } from './ui/SocialIcons'

const YEAR = new Date().getFullYear()
const linkCls = 'text-left text-sm text-muted transition-colors hover:text-white'

const socials = [
  { label: 'X', icon: XIcon },
  { label: 'Instagram', icon: InstagramIcon },
  { label: 'LinkedIn', icon: LinkedInIcon },
  { label: 'Facebook', icon: FacebookIcon },
]

export function Footer() {
  const { open, notify } = useEarlyAccess()

  return (
    <footer className="relative border-t border-white/[0.07] pt-16 pb-10 sm:pt-20">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <a href="#top" aria-label="Back to top" className="inline-block rounded-lg">
              <Logo />
            </a>
            <p className="mt-5 max-w-xs font-serif text-2xl leading-snug text-white/90 italic">
              Every Lead Has Potential. Make Every Connection Count.
            </p>
            {/* TODO(launch): replace with real social profile links. */}
            <div className="mt-6 flex gap-2">
              {socials.map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  aria-label={`ReachLoop on ${label} (coming soon)`}
                  onClick={() => notify(`Our ${label} page is launching soon.`)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted transition hover:-translate-y-0.5 hover:border-mint/40 hover:text-mint"
                >
                  <Icon />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <FooterColumn title="Platform">
              {navLinks.slice(0, 3).map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={linkCls}>
                    {l.label}
                  </a>
                </li>
              ))}
            </FooterColumn>
            <FooterColumn title="Company">
              <li>
                <a href="#about" className={linkCls}>
                  About
                </a>
              </li>
              <li>
                <button className={linkCls} onClick={() => open({ kind: 'talk' })}>
                  Contact
                </button>
              </li>
              <li>
                <button className={linkCls} onClick={() => open({ kind: 'signin' })}>
                  Log In
                </button>
              </li>
            </FooterColumn>
            {/* TODO(launch): link to real legal pages. */}
            <FooterColumn title="Legal">
              {['Privacy Policy', 'Terms of Service'].map((label) => (
                <li key={label}>
                  <button className={linkCls} onClick={() => notify(`${label} will be published before launch.`)}>
                    {label}
                  </button>
                </li>
              ))}
            </FooterColumn>
          </div>
        </div>

        <div aria-hidden="true" className="pointer-events-none mt-16 overflow-hidden select-none">
          <p className="text-center text-[clamp(3.5rem,15.5vw,13.5rem)] leading-[0.8] font-semibold tracking-[-0.06em] text-white/[0.05]">
            ReachLoop
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-muted sm:flex-row">
          <p>© {YEAR} ReachLoop. All rights reserved.</p>
          <p>Previews use illustrative demo data.</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <nav aria-label={title}>
      <p className="font-mono text-[0.66rem] font-medium tracking-[0.18em] text-white/90 uppercase">{title}</p>
      <ul className="mt-4 space-y-3">{children}</ul>
    </nav>
  )
}
