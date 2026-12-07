import { useCallback } from 'react'
import type { MouseEvent } from 'react'

/** Writes the cursor position into --mx / --my, used by the `.spotlight` utility. */
export function useSpotlight() {
  return useCallback((e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }, [])
}
