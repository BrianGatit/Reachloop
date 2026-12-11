import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ArrowRight, PlayCircle } from 'lucide-react'
import { useEarlyAccess } from '../hooks/useEarlyAccess'
import { Button } from './ui/Button'

const ease = [0.22, 1, 0.36, 1] as const

const word: Variants = {
  hidden: { opacity: 0, y: '0.4em', filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
}

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={i}>
          <motion.span variants={word} className="inline-block">
            {w}
          </motion.span>{' '}
        </span>
      ))}
    </>
  )
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
})

/**
 * Reading order (most to least important):
 * 1. Who it's for (recognition)   2. What you'd lose (headline)
 * 3. How it helps (empathy first)  4. One low-risk action
 * 5. Reassurance                   6. The human touch
 */
export function Hero() {
  const { open } = useEarlyAccess()

  return (
    <section id="top" className="hero-light relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-28" aria-labelledby="hero-title">
      <div className="container-x relative">
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          {/* 1 · Who it's for */}
          <motion.p
            {...fade(0.05)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pr-4 pl-1.5 text-sm font-medium text-slate-700"
          >
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">New</span>
            For boutiques &amp; online sellers in Kenya
          </motion.p>

          {/* 2 · The headline: a familiar loss, said plainly */}
          <motion.h1
            id="hero-title"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
            className="mt-8 font-display text-[clamp(2.75rem,7vw,5.25rem)] leading-[1.02] font-black tracking-[-0.035em] text-balance text-ink"
          >
            <span className="block">
              <Words text="Every lead has potential." />
            </span>
            <span className="block">
              <Words text="Never let one" />
              <motion.span variants={word} className="relative inline-block whitespace-nowrap font-black text-[#087A4B]">
                go cold.
                <svg
                  className="absolute -bottom-[0.28em] left-0 h-[0.28em] w-full overflow-visible"
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M3 15 C 38 11, 74 16, 110 10 C 148 5, 188 12, 224 9 C 252 7, 278 11, 297 8"
                    fill="none"
                    stroke="#087A4B"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, delay: 1, ease }}
                  />
                  <motion.path
                    d="M18 19 C 67 15, 105 20, 151 15 C 198 11, 248 17, 282 13"
                    fill="none"
                    stroke="#087A4B"
                    strokeWidth="2"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: 1.18, ease }}
                  />
                  <motion.path
                    d="M92 8 C 121 6, 148 10, 176 7 M206 12 C 228 10, 245 12, 263 10"
                    fill="none"
                    stroke="#087A4B"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, delay: 1.28, ease }}
                  />
                </svg>
              </motion.span>
            </span>
          </motion.h1>

          {/* 3 · Empathy first, then what ReachLoop does */}
          <motion.p
            {...fade(0.6)}
            className="mx-auto mt-8 max-w-2xl text-[1.15rem] leading-[1.7] text-pretty text-slate-600 sm:text-[1.25rem]"
          >
            You’re busy serving customers. <span className="font-semibold text-slate-900">ReachLoop remembers who asked</span>,
            reminds you when to follow up, and helps you write the reply, so more chats turn into sales.
          </motion.p>

          {/* 4 · One clear, low-risk action */}
          <motion.div {...fade(0.75)} className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
            <Button size="lg" variant="dark" onClick={() => open({ kind: 'start' })} className="sm:px-8">
              Start for free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="light" href="#how-it-works">
              <PlayCircle className="h-4 w-4 text-emerald-600" />
              See how it works
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
