import { motion } from 'framer-motion'
import { Bell, BriefcaseBusiness, Flower2, Package, Sparkles, Store } from 'lucide-react'
import type { ReactNode } from 'react'
import { useEarlyAccess } from '../hooks/useEarlyAccess'
import { useSpotlight } from '../hooks/useSpotlight'
import { Reveal } from './ui/Reveal'
import { SectionCTA } from './ui/SectionCTA'
import { Accent, SectionHeading } from './ui/SectionHeading'

const others = [
  { icon: Package, title: 'Online retailers', example: 'Cart question → reminder in 24h' },
  { icon: Flower2, title: 'Beauty businesses', example: '“Time for your next appointment?”' },
  { icon: BriefcaseBusiness, title: 'Freelancers & agencies', example: 'Quote sent → check in after 3 days' },
  { icon: Store, title: 'Growing small businesses', example: 'Every inquiry → a next step' },
]

export function AudienceSection() {
  const { open } = useEarlyAccess()

  return (
    <section id="audience" className="section-light relative py-24 sm:py-32" aria-labelledby="audience-title">
      <div className="container-x">
        <SectionHeading
          tone="light"
          eyebrow="Who it’s for"
          title={
            <span id="audience-title">
              Built for Businesses That Sell Through <Accent tone="light">Conversations.</Accent>
            </span>
          }
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <BoutiqueCard />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {others.map((o, i) => (
              <Reveal key={o.title} delay={0.08 * i}>
                <SmallCard {...o} />
              </Reveal>
            ))}
          </div>
        </div>

        <SectionCTA label="Find Your Fit" onClick={() => open({ kind: 'start' })} align="center" variant="dark" className="mt-12" />
      </div>
    </section>
  )
}

function SmallCard({ icon: Icon, title, example }: (typeof others)[number]) {
  const onMove = useSpotlight()
  return (
    <motion.article
      onMouseMove={onMove}
      whileHover={{ y: -4 }}
      className="spotlight surface-light group flex h-full flex-col rounded-3xl p-5 transition-shadow hover:shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)]"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-mint transition-colors group-hover:bg-mint group-hover:text-white">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 flex-1 text-lg font-bold tracking-[-0.02em] text-ink">{title}</h3>
      <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-[0.8rem] font-medium text-slate-700 ring-1 ring-slate-200">{example}</p>
    </motion.article>
  )
}

const garments: { fabric: string; shape: 'dress' | 'top' | 'skirt'; tag?: string }[] = [
  { fabric: 'fabric-ankara', shape: 'dress', tag: '12 asked' },
  { fabric: 'fabric-linen', shape: 'dress' },
  { fabric: 'fabric-silk', shape: 'top' },
  { fabric: 'fabric-kitenge', shape: 'skirt', tag: 'Restocked' },
  { fabric: 'fabric-linen', shape: 'top' },
]

const clip: Record<'dress' | 'top' | 'skirt', string> = {
  dress: 'polygon(32% 0, 68% 0, 74% 14%, 66% 30%, 92% 100%, 8% 100%, 34% 30%, 26% 14%)',
  top: 'polygon(30% 0, 70% 0, 100% 18%, 88% 36%, 78% 30%, 78% 70%, 22% 70%, 22% 30%, 12% 36%, 0 18%)',
  skirt: 'polygon(24% 0, 76% 0, 96% 80%, 4% 80%)',
}

function BoutiqueCard() {
  const onMove = useSpotlight()
  return (
    <article
      onMouseMove={onMove}
      className="spotlight ring-gradient relative flex h-full flex-col overflow-hidden rounded-3xl bg-navy-2 p-6 text-white sm:p-8"
    >
      <span className="w-fit rounded-full bg-mint px-2.5 py-1 font-mono text-[0.62rem] font-semibold tracking-[0.14em] text-white uppercase">
        Primary focus
      </span>
      <h3 className="mt-5 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
        Clothing <Accent>boutiques</Accent>
      </h3>
      <p className="mt-2 text-muted">Remember who wanted what. Follow up before they buy elsewhere.</p>

      <div className="relative mt-8 flex flex-1 flex-col rounded-2xl border border-white/[0.07] bg-ink/50 px-4 pt-6 pb-4" aria-hidden="true">
        <div className="absolute inset-x-6 top-6 h-[3px] rounded-full bg-white/25" />
        <div className="flex justify-around gap-2">
          {garments.map((g, i) => (
            <motion.div
              key={i}
              className="relative flex flex-col items-center"
              style={{ transformOrigin: 'top center' }}
              animate={{ rotate: [0, i % 2 ? 2 : -2, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg viewBox="0 0 20 14" className="h-3.5 w-5 text-white/40" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M10 1v3M2 13l8-8 8 8z" />
              </svg>
              <div className={`${g.fabric} h-28 w-14 shadow-lg sm:h-36 sm:w-[4.5rem]`} style={{ clipPath: clip[g.shape] }} />
              {g.tag && (
                <span className="absolute top-12 -right-3 rounded-md bg-ink/90 px-1.5 py-0.5 text-[0.58rem] font-medium whitespace-nowrap text-mint ring-1 ring-mint/30">
                  {g.tag}
                </span>
              )}
            </motion.div>
          ))}
        </div>
        <div className="mt-auto grid gap-2 pt-5 sm:grid-cols-2">
          <Chip icon={<Sparkles className="h-3.5 w-3.5 text-mint" />}>12 asked about the Ankara dress</Chip>
          <Chip icon={<Bell className="h-3.5 w-3.5 text-amber" />}>Restock alert ready</Chip>
        </div>
      </div>
    </article>
  )
}

function Chip({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-navy/80 px-3 py-2 text-[0.74rem] text-white/80">
      {icon}
      <span>{children}</span>
    </div>
  )
}
