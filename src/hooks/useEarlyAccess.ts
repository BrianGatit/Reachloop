import { createContext, useContext } from 'react'

/**
 * Every "start" style CTA, Sign In and Book a Demo opens the access dialog.
 * TODO(launch): replace with real sign-up, sign-in and demo-booking destinations.
 */
export type AccessIntent = { kind: 'start'; plan?: string } | { kind: 'signin' } | { kind: 'demo' } | { kind: 'talk' }

export interface EarlyAccessApi {
  open: (intent: AccessIntent) => void
  /** Short toast for destinations that don't exist yet. */
  notify: (message: string) => void
}

export const EarlyAccessContext = createContext<EarlyAccessApi | null>(null)

export function useEarlyAccess(): EarlyAccessApi {
  const ctx = useContext(EarlyAccessContext)
  if (!ctx) throw new Error('useEarlyAccess must be used inside <EarlyAccessProvider>')
  return ctx
}
