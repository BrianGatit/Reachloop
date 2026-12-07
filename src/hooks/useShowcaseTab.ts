export type ShowcaseTab = 'customers' | 'followups' | 'whatsapp' | 'sales'

const EVENT = 'reachloop:showcase-tab'

/** Ask the product showcase to switch tab and scroll it into view. */
export function openShowcaseTab(tab: ShowcaseTab) {
  window.dispatchEvent(new CustomEvent<ShowcaseTab>(EVENT, { detail: tab }))
  document.getElementById('platform')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function onShowcaseTab(handler: (tab: ShowcaseTab) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<ShowcaseTab>).detail)
  window.addEventListener(EVENT, listener)
  return () => window.removeEventListener(EVENT, listener)
}
