import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Info, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { EarlyAccessContext } from '../hooks/useEarlyAccess'
import type { AccessIntent } from '../hooks/useEarlyAccess'
import { LogoMark } from './ui/Logo'

const copy: Record<AccessIntent['kind'], { title: string; body: string; cta: string; done: string }> = {
  start: {
    title: 'Get early access to ReachLoop',
    body: 'We’re opening ReachLoop to a small group of businesses first. Tell us about yours and we’ll reach out when your spot is ready.',
    cta: 'Request early access',
    done: 'Once sign-ups open, this is where your early access request will be received.',
  },
  signin: {
    title: 'Sign-in opens with early access',
    body: 'ReachLoop accounts aren’t open yet. Request early access and we’ll send your sign-in details when your workspace is ready.',
    cta: 'Request early access',
    done: 'Once accounts open, this is where your access request will be received.',
  },
  talk: {
    title: 'Talk to the ReachLoop team',
    body: 'Tell us about your business and how you follow up today. We’ll get back to you.',
    cta: 'Send message',
    done: 'Once messaging is live, this is where your message will be received.',
  },
  demo: {
    title: 'Book a ReachLoop demo',
    body: 'Tell us how you handle customer follow-ups today. We’ll contact you to arrange a short walkthrough.',
    cta: 'Request a demo',
    done: 'Once demo booking is live, this is where your request will be received.',
  },
}

const businessTypes = ['Clothing boutique', 'Online retailer', 'Beauty business', 'Freelancer / agency', 'Other small business']

export function EarlyAccessProvider({ children }: { children: ReactNode }) {
  const [intent, setIntent] = useState<AccessIntent | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)
  const lastFocus = useRef<HTMLElement | null>(null)
  const firstField = useRef<HTMLInputElement>(null)

  const open = useCallback((next: AccessIntent) => {
    lastFocus.current = document.activeElement as HTMLElement | null
    setSubmitted(false)
    setIntent(next)
  }, [])

  const close = useCallback(() => {
    setIntent(null)
    lastFocus.current?.focus?.()
  }, [])

  const notify = useCallback((message: string) => {
    setToast(message)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 3200)
  }, [])

  useEffect(() => {
    if (!intent) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => firstField.current?.focus(), 80)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      window.clearTimeout(t)
    }
  }, [intent, close])

  const api = useMemo(() => ({ open, notify }), [open, notify])

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    // TODO(launch): send the form to a real endpoint. No backend exists yet,
    // so nothing is transmitted or stored.
    setSubmitted(true)
  }

  const c = intent ? copy[intent.kind] : null
  const plan = intent?.kind === 'start' ? intent.plan : undefined

  return (
    <EarlyAccessContext.Provider value={api}>
      {children}

      <AnimatePresence>
        {intent && c && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end justify-center p-3 sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              aria-label="Close dialog"
              className="absolute inset-0 cursor-default bg-ink/70 backdrop-blur-sm"
              onClick={close}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="ea-title"
              className="surface relative w-full max-w-md overflow-hidden rounded-3xl p-6 sm:p-8"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            >
              <button
                onClick={close}
                aria-label="Close"
                className="absolute top-4 right-4 rounded-full p-2 text-muted transition hover:bg-white/5 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {!submitted ? (
                <form onSubmit={onSubmit} className="relative">
                  <LogoMark className="h-10 w-10" />
                  <h2 id="ea-title" className="mt-5 text-2xl font-semibold tracking-[-0.03em]">
                    {c.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.body}</p>
                  {plan && (
                    <p className="mt-3 inline-flex rounded-full bg-mint/10 px-3 py-1 text-xs font-medium text-mint ring-1 ring-mint/25">
                      {plan} plan
                    </p>
                  )}

                  <div className="mt-6 space-y-3">
                    <Field label="Your name">
                      <input ref={firstField} required autoComplete="name" className={inputCls} placeholder="e.g. Amina W." />
                    </Field>
                    <Field label="Business name">
                      <input required autoComplete="organization" className={inputCls} placeholder="e.g. Amina’s Closet" />
                    </Field>
                    <Field label="Type of business">
                      <select className={`${inputCls} appearance-none`} defaultValue={businessTypes[0]}>
                        {businessTypes.map((b) => (
                          <option key={b} className="bg-navy">
                            {b}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Email or WhatsApp number">
                      <input required className={inputCls} placeholder="you@business.co.ke or +254…" />
                    </Field>
                  </div>

                  <button
                    type="submit"
                    className="group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-mint font-medium text-white transition hover:bg-blue-600"
                  >
                    {c.cta}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </button>
                  <p className="mt-4 flex items-start gap-2 text-[0.72rem] leading-relaxed text-muted/80">
                    <Info className="mt-px h-3.5 w-3.5 shrink-0" />
                    Preview build: this form is a frontend demonstration. Your details are not sent or stored anywhere.
                  </p>
                </form>
              ) : (
                <div className="relative py-6 text-center">
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                    className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-mint/15 ring-1 ring-mint/40"
                  >
                    <CheckCircle2 className="h-7 w-7 text-mint" />
                  </motion.div>
                  <h2 id="ea-title" className="mt-5 text-2xl font-semibold tracking-[-0.03em]">
                    Thanks, request noted (preview)
                  </h2>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted">
                    This page is a frontend preview, so no data was submitted. {c.done}
                  </p>
                  <button
                    onClick={close}
                    className="mt-6 inline-flex h-11 items-center justify-center rounded-full border border-white/12 px-6 text-sm font-medium transition hover:border-mint/40 hover:bg-white/5"
                  >
                    Back to the site
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="glass fixed bottom-5 left-1/2 z-[110] flex -translate-x-1/2 items-center gap-2.5 rounded-full px-4 py-2.5 text-sm shadow-2xl"
          >
            <span className="h-2 w-2 rounded-full bg-mint" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </EarlyAccessContext.Provider>
  )
}

const inputCls =
  'h-11 w-full rounded-xl border border-white/10 bg-ink/60 px-3.5 text-sm text-white placeholder:text-muted/60 outline-none transition focus:border-mint/60 focus:ring-4 focus:ring-mint/10'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted">{label}</span>
      {children}
    </label>
  )
}
