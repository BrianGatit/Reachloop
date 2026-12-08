import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { plans } from '../data/content'
import { useEarlyAccess } from '../hooks/useEarlyAccess'
import { useSpotlight } from '../hooks/useSpotlight'
import { Reveal } from './ui/Reveal'
import { Accent, SectionHeading } from './ui/SectionHeading'

export function Pricing() {
  const { open } = useEarlyAccess()
  const onMove = useSpotlight()

  return (
    <section id="pricing" className="section-light relative py-24 sm:py-32" aria-labelledby="pricing-title">
      <div className="container-x relative">
        <SectionHeading
          align="center"
          tone="light"
          eyebrow="Pricing"
          title={
            <span id="pricing-title">
              Start Free. <Accent tone="light">Grow</Accent> When Ready.
            </span>
          }
        />

        <div className="mt-14 grid items-stretch gap-4 lg:grid-cols-3 lg:gap-5">
          {plans.map((p, i) => {
            const rec = p.recommended
            return (
              <Reveal key={p.name} delay={i * 0.08} className={rec ? 'lg:-my-4' : ''}>
                <motion.article
                  onMouseMove={onMove}
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className={`spotlight relative flex h-full flex-col rounded-3xl p-7 sm:p-8 ${
                    rec
                      ? 'bg-ink text-white shadow-[0_40px_80px_-30px_rgba(11,18,32,0.6)] ring-1 ring-ink'
                      : 'surface-light text-ink'
                  }`}
                >
                  {rec && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-mint px-3 py-1 font-mono text-[0.62rem] font-semibold tracking-[0.16em] whitespace-nowrap text-ink uppercase">
                      Recommended
                    </span>
                  )}
                  <h3 className={`font-display text-sm font-bold tracking-[0.12em] uppercase ${rec ? 'text-mint' : 'text-slate-500'}`}>{p.name}</h3>
                  <p className="mt-5 flex items-baseline gap-1.5">
                    <span className={`text-lg font-medium ${rec ? 'text-muted' : 'text-slate-500'}`}>KSh</span>
                    <span className="font-display text-5xl font-extrabold tracking-[-0.04em]">{p.price}</span>
                    <span className={`text-sm ${rec ? 'text-muted' : 'text-slate-500'}`}>/month</span>
                  </p>
                  <p className={`mt-2 ${rec ? 'text-white/80' : 'text-slate-600'}`}>{p.blurb}</p>

                  <button
                    onClick={() => open({ kind: 'start', plan: p.name })}
                    className={`group mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full font-medium transition duration-300 ${
                      rec
                        ? 'bg-mint text-ink shadow-[0_10px_30px_-10px_rgba(52,211,153,0.8)] hover:bg-mint-soft'
                        : 'bg-ink text-white hover:bg-navy-3'
                    }`}
                  >
                    {p.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <ul className={`mt-7 space-y-3 border-t pt-7 ${rec ? 'border-white/[0.1]' : 'border-slate-200'}`}>
                    {p.features.map((f) => (
                      <li key={f} className={`flex items-start gap-3 text-[0.95rem] ${rec ? 'text-white/85' : 'text-slate-700'}`}>
                        <span className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full ${rec ? 'bg-mint text-ink' : 'bg-emerald-100 text-emerald-700'}`}>
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-12 text-center text-sm text-slate-500">Proposed launch pricing. Messaging charges may apply.</p>
      </div>
    </section>
  )
}
