import { AnimatePresence, motion } from 'framer-motion'
import {
  BarChart3,
  BellRing,
  Check,
  CheckCheck,
  Clock3,
  FlaskConical,
  MessageCircle,
  Pencil,
  Search,
  Sparkles,
  Undo2,
  Users,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { LeadStatus } from '../data/content'
import { sampleCustomers } from '../data/content'
import { useEarlyAccess } from '../hooks/useEarlyAccess'
import { onShowcaseTab } from '../hooks/useShowcaseTab'
import type { ShowcaseTab } from '../hooks/useShowcaseTab'
import { Avatar } from './ui/Avatar'
import { Counter } from './ui/Counter'
import { LogoMark } from './ui/Logo'
import { Reveal } from './ui/Reveal'
import { SectionCTA } from './ui/SectionCTA'
import { Accent, SectionHeading } from './ui/SectionHeading'
import { StatusBadge } from './ui/StatusBadge'
import { WhatsAppIcon } from './ui/SocialIcons'

const tabs: { key: ShowcaseTab; label: string; short: string; icon: typeof Users; caption: string }[] = [
  { key: 'customers', label: 'Customer Management', short: 'Customers', icon: Users, caption: 'Keep customer details and inquiries organized.' },
  { key: 'followups', label: 'Smart Follow-Ups', short: 'Follow-ups', icon: BellRing, caption: 'Never lose track of who needs a response.' },
  { key: 'whatsapp', label: 'WhatsApp Conversations', short: 'Conversations', icon: MessageCircle, caption: 'Manage supported customer conversations in one workflow.' },
  { key: 'sales', label: 'Sales Tracking', short: 'Sales', icon: BarChart3, caption: 'Understand which opportunities become recorded sales.' },
]

const panel = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
}

export function ProductShowcase() {
  const { open } = useEarlyAccess()
  const [tab, setTab] = useState<ShowcaseTab>('customers')
  useEffect(() => onShowcaseTab(setTab), [])
  const current = tabs.find((t) => t.key === tab)!

  return (
    <section id="platform" className="relative bg-navy py-24 sm:py-32" aria-labelledby="product-title">

      <div className="container-x relative">
        <SectionHeading
          align="center"
          eyebrow="The platform"
          title={
            <span id="product-title">
              Software That Feels Like It <Accent>Already Works</Accent> for You.
            </span>
          }
        />

        <Reveal delay={0.1} className="mt-12">
          <div
            role="tablist"
            aria-label="Product capabilities"
            className="scrollbar-none mx-auto flex max-w-full gap-1 overflow-x-auto rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1.5 sm:w-fit sm:rounded-full"
          >
            {tabs.map(({ key, label, icon: Icon }) => {
              const selected = tab === key
              return (
                <button
                  key={key}
                  role="tab"
                  id={`tab-${key}`}
                  aria-selected={selected}
                  aria-controls="product-panel"
                  onClick={() => setTab(key)}
                  className={`relative flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors sm:rounded-full ${
                    selected ? 'text-ink' : 'text-muted hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="product-tab"
                      className="absolute inset-0 rounded-xl bg-mint sm:rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Icon className="relative h-4 w-4" />
                  <span className="relative">{label}</span>
                </button>
              )
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={current.key}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 text-center text-[0.95rem] text-white/80"
            >
              {current.caption}
            </motion.p>
          </AnimatePresence>
        </Reveal>

        <Reveal delay={0.15} className="relative mt-8">
          <div role="tabpanel" id="product-panel" aria-labelledby={`tab-${tab}`} className="relative min-h-[480px]">
            <AnimatePresence mode="wait">
              <motion.div key={tab} {...panel}>
                <Frame active={tab}>
                  {tab === 'customers' && <CustomersPanel />}
                  {tab === 'followups' && <FollowupsPanel />}
                  {tab === 'whatsapp' && <WhatsAppPanel />}
                  {tab === 'sales' && <SalesPanel />}
                </Frame>
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mx-auto mt-5 flex max-w-2xl items-start justify-center gap-2 text-center text-xs leading-relaxed text-muted">
            <FlaskConical className="mt-px h-3.5 w-3.5 shrink-0 text-mint" />
            Interactive preview · demo data. WhatsApp and message drafts are in development.
          </p>
        </Reveal>

        <SectionCTA label="Explore the Platform" onClick={() => open({ kind: 'start' })} align="center" className="mt-10" />
      </div>
    </section>
  )
}

/* ───────── App frame ───────── */

function Frame({ active, children }: { active: ShowcaseTab; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex h-10 items-center gap-3 border-b border-white/[0.07] bg-ink/60 px-4" aria-hidden="true">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <span className="mx-auto rounded-md bg-white/[0.04] px-3 py-1 font-mono text-[0.6rem] text-muted">
          ReachLoop · preview
        </span>
        <span className="w-[42px]" />
      </div>
      <div className="flex">
        <nav className="hidden w-[188px] shrink-0 border-r border-white/[0.06] bg-ink/30 p-3 lg:block" aria-hidden="true">
          <div className="flex items-center gap-2 px-2 pb-3">
            <LogoMark className="h-5 w-5" />
            <span className="text-[0.72rem] font-semibold">Amina’s Closet</span>
          </div>
          {tabs.map(({ key, short, icon: Icon }) => (
            <div
              key={key}
              className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[0.75rem] ${
                active === key ? 'bg-mint/10 text-mint' : 'text-muted'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {short}
            </div>
          ))}
        </nav>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}

function PanelHeader({ title, meta }: { title: string; meta?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h3 className="text-base font-semibold tracking-tight">{title}</h3>
      {meta}
    </div>
  )
}

/* ───────── Customers ───────── */

const filters: ('All' | LeadStatus)[] = ['All', 'New', 'Follow-up due', 'Interested', 'Converted']

function CustomersPanel() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return sampleCustomers.filter(
      (c) =>
        (filter === 'All' || c.status === filter) &&
        (!q || c.name.toLowerCase().includes(q) || c.interest.toLowerCase().includes(q)),
    )
  }, [query, filter])

  return (
    <div className="p-4 sm:p-5">
      <PanelHeader
        title="Customers"
        meta={
          <label className="relative block w-full sm:w-60">
            <span className="sr-only">Search demo customers</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or interest"
              className="h-9 w-full rounded-lg border border-white/10 bg-ink/60 pr-3 pl-8 text-sm outline-none placeholder:text-muted/60 focus:border-mint/50"
            />
          </label>
        }
      />

      <div className="scrollbar-none mt-4 flex gap-1.5 overflow-x-auto" role="group" aria-label="Filter by status">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`shrink-0 rounded-full px-3 py-1 text-xs transition ${
              filter === f ? 'bg-white text-ink' : 'bg-white/[0.05] text-muted hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.07]">
        <div className="hidden grid-cols-[1.4fr_1.3fr_0.9fr_0.8fr] gap-3 bg-white/[0.03] px-4 py-2.5 font-mono text-[0.6rem] tracking-[0.12em] text-muted uppercase md:grid">
          <span>Customer</span>
          <span>Interested in</span>
          <span>Status</span>
          <span>Last contact</span>
        </div>
        <ul className="divide-y divide-white/[0.05]">
          <AnimatePresence initial={false}>
            {rows.map((c) => (
              <motion.li
                layout
                key={c.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 transition-colors hover:bg-white/[0.025] md:grid-cols-[1.4fr_1.3fr_0.9fr_0.8fr]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar initials={c.initials} hue={c.hue} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{c.name}</p>
                    <p className="truncate text-[0.7rem] text-muted">
                      <span className="md:hidden">{c.interest} · </span>via {c.source}
                    </p>
                  </div>
                </div>
                <p className="hidden truncate text-sm text-white/80 md:block">{c.interest}</p>
                <div className="flex flex-col items-end gap-1 md:items-start">
                  <StatusBadge status={c.status} />
                  <span className="text-[0.66rem] text-muted md:hidden">{c.lastContact}</span>
                </div>
                <p className="hidden text-sm text-muted md:block">{c.lastContact}</p>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {rows.length === 0 && <p className="px-4 py-10 text-center text-sm text-muted">No demo customers match that search.</p>}
      </div>
    </div>
  )
}

/* ───────── Follow-ups ───────── */

const followups = [
  { id: 1, ini: 'KO', name: 'Kevin Odhiambo', reason: 'Asked about white sneakers, size 43', when: 'Overdue', hue: 'from-lime-200 to-emerald-400' },
  { id: 2, ini: 'WM', name: 'Wanjiru Mwangi', reason: 'Interested in the linen dress, size M', when: 'Today 10:00', hue: 'from-emerald-300 to-teal-500' },
  { id: 3, ini: 'BK', name: 'Brian Kiprotich', reason: 'Looking for a gift shirt', when: 'Today 14:30', hue: 'from-sky-200 to-indigo-400' },
  { id: 4, ini: 'NK', name: 'Njeri Kamau', reason: 'Waiting for the kitenge restock', when: 'Friday', hue: 'from-violet-200 to-purple-400' },
]

const drafts: Record<number, string> = {
  1: 'Hi Kevin! The white sneakers in size 43 are back in stock. Should I keep a pair for you until Saturday?',
  2: 'Hi Wanjiru, the linen dress you liked is still available in M. Would you like me to reserve it for pickup or delivery?',
  3: 'Hi Brian, just checking in on the gift shirt. We can gift-wrap it for free. Want me to set one aside?',
  4: 'Hi Njeri, good news: the kitenge skirts are back. You’re the first to know. Shall I keep one for you?',
}

function FollowupsPanel() {
  const [selected, setSelected] = useState(2)
  const [done, setDone] = useState<Record<number, boolean>>({})
  const [text, setText] = useState(drafts)
  const [editing, setEditing] = useState(false)
  const current = followups.find((f) => f.id === selected)!
  const isDone = done[selected]

  const select = (id: number) => {
    setEditing(false)
    setSelected(id)
  }

  return (
    <div className="grid md:grid-cols-[1fr_1.1fr]">
      <div className="border-b border-white/[0.06] p-4 sm:p-5 md:border-r md:border-b-0">
        <PanelHeader
          title="Follow-ups"
          meta={<span className="rounded-full bg-amber/10 px-2 py-0.5 text-[0.66rem] text-amber">4 need attention</span>}
        />
        <div className="mt-4 space-y-1.5">
          {followups.map((f) => (
            <button
              key={f.id}
              onClick={() => select(f.id)}
              aria-pressed={selected === f.id}
              className={`flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition ${
                selected === f.id ? 'bg-mint/10 ring-1 ring-mint/30' : 'bg-white/[0.025] hover:bg-white/[0.05]'
              }`}
            >
              <Avatar initials={f.ini} hue={f.hue} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[0.84rem] font-medium">{f.name}</p>
                <p className="truncate text-[0.7rem] text-muted">{f.reason}</p>
              </div>
              {done[f.id] ? (
                <span className="flex items-center gap-1 text-[0.66rem] text-mint">
                  <Check className="h-3 w-3" /> Done
                </span>
              ) : (
                <span className={`text-[0.66rem] whitespace-nowrap ${f.when === 'Overdue' ? 'text-rose' : 'text-muted'}`}>
                  {f.when}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.22 }}
          >
            <div className="flex items-center gap-3">
              <Avatar initials={current.ini} hue={current.hue} size="md" />
              <div>
                <p className="font-semibold">{current.name}</p>
                <p className="flex items-center gap-1 text-xs text-muted">
                  <Clock3 className="h-3 w-3" /> {current.when === 'Overdue' ? 'Follow-up overdue' : `Follow up: ${current.when}`}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-mint/25 bg-mint/[0.06] p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-medium text-mint">
                  <Sparkles className="h-3.5 w-3.5" /> Suggested message
                </p>
                <span className="rounded-full border border-white/10 px-2 py-0.5 text-[0.6rem] text-muted">In development</span>
              </div>
              {editing ? (
                <label className="mt-3 block">
                  <span className="sr-only">Edit message</span>
                  <textarea
                    autoFocus
                    rows={4}
                    value={text[selected]}
                    onChange={(e) => setText((t) => ({ ...t, [selected]: e.target.value }))}
                    className="w-full resize-none rounded-xl border border-mint/30 bg-ink/70 p-3 text-[0.9rem] leading-relaxed outline-none focus:border-mint/60"
                  />
                </label>
              ) : (
                <p className="mt-3 text-[0.92rem] leading-relaxed text-white/90">{text[selected]}</p>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {isDone ? (
                <div className="flex w-full items-center justify-between rounded-xl bg-mint/10 px-4 py-3 text-sm text-mint ring-1 ring-mint/25">
                  <span className="flex items-center gap-2">
                    <CheckCheck className="h-4 w-4" /> Marked as followed up (demo)
                  </span>
                  <button
                    onClick={() => setDone((d) => ({ ...d, [selected]: false }))}
                    className="flex items-center gap-1 text-xs opacity-80 hover:opacity-100"
                  >
                    <Undo2 className="h-3 w-3" /> Undo
                  </button>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setEditing(false)
                      setDone((d) => ({ ...d, [selected]: true }))
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-mint px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
                  >
                    <Check className="h-4 w-4" /> Mark as followed up
                  </button>
                  <button
                    onClick={() => setEditing((v) => !v)}
                    aria-pressed={editing}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition hover:border-white/25"
                  >
                    <Pencil className="h-3.5 w-3.5" /> {editing ? 'Done editing' : 'Edit message'}
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ───────── WhatsApp ───────── */

function WhatsAppPanel() {
  const [sent, setSent] = useState(false)
  return (
    <div className="grid md:grid-cols-[1.4fr_1fr]">
      <div className="border-b border-white/[0.06] md:border-r md:border-b-0">
        <div className="flex items-center gap-3 border-b border-white/[0.06] bg-[#0f2620] px-4 py-3">
          <Avatar initials="WM" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">Wanjiru Mwangi</p>
            <p className="flex items-center gap-1 text-[0.68rem] text-mint-soft/80">
              <WhatsAppIcon className="h-3 w-3" /> WhatsApp
            </p>
          </div>
          <span className="rounded-full border border-white/10 px-2 py-0.5 text-[0.6rem] text-muted">In development</span>
        </div>
        <div className="space-y-3 bg-[#0b1714] p-4 text-[0.85rem] leading-relaxed">
          <Bubble side="in" time="18:42">
            Hi! Do you have the linen dress in size M? How much is it? 😍
          </Bubble>
          <Bubble side="out" time="18:50">
            Yes, we have it in M 💚 It’s KSh 3,200. Pickup in Westlands or delivery within Nairobi.
          </Bubble>
          <Bubble side="in" time="18:53">
            Let me think about it, will get back to you.
          </Bubble>
          <AnimatePresence>
            {sent && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <Bubble side="out" time="Today 10:00">
                  Hi Wanjiru 😊 just checking in. The linen dress is still available in M. Shall I reserve it for you?
                </Bubble>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap gap-1.5">
          {['Linen dress', 'Size M', 'Prefers pickup'].map((t) => (
            <span key={t} className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[0.72rem] text-white/80">
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted">Status</span>
          <StatusBadge status={sent ? 'Interested' : 'Follow-up due'} />
        </div>
        <div className="rounded-2xl border border-amber/25 bg-amber/[0.05] p-4">
          <p className="flex items-center gap-1.5 text-xs font-medium text-amber">
            <BellRing className="h-3.5 w-3.5" /> No reply for 2 days
          </p>
          <p className="mt-2 text-[0.85rem] leading-relaxed text-white/85">Send a friendly check-in before she buys elsewhere.</p>
          <button
            onClick={() => setSent((v) => !v)}
            className={`mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${
              sent ? 'border border-mint/40 text-mint hover:bg-mint/10' : 'bg-mint text-white hover:bg-blue-600'
            }`}
          >
            {sent ? (
              <>
                <Undo2 className="h-4 w-4" /> Undo (demo)
              </>
            ) : (
              <>
                <MessageCircle className="h-4 w-4" /> Send check-in
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

function Bubble({ side, time, children }: { side: 'in' | 'out'; time: string; children: ReactNode }) {
  return (
    <div
      className={`max-w-[85%] rounded-xl px-3 py-2 ${
        side === 'in' ? 'rounded-tl-sm bg-white/[0.08]' : 'ml-auto rounded-tr-sm bg-[#1f6f55]'
      }`}
    >
      {children}
      <span className="mt-1 flex items-center justify-end gap-1 text-[0.62rem] text-white/50">
        {time}
        {side === 'out' && <CheckCheck className="h-3 w-3 text-sky" />}
      </span>
    </div>
  )
}

/* ───────── Sales ───────── */

const funnel = [
  { k: 'Inquiries', v: 248 },
  { k: 'Interested', v: 61 },
  { k: 'Converted', v: 18 },
]

const recentSales = [
  ['AO', 'Achieng Otieno', 'Ankara two-piece', 'KSh 3,200', 'from-amber-200 to-orange-400', 'Repeat buyer'],
  ['MW', 'Mercy Wambui', 'Bridal set', 'KSh 5,800', 'from-violet-200 to-purple-400', ''],
  ['KO', 'Kevin Odhiambo', 'White sneakers', 'KSh 4,500', 'from-lime-200 to-emerald-400', ''],
]

function SalesPanel() {
  return (
    <div className="p-4 sm:p-5">
      <PanelHeader title="Sales this month" meta={<span className="rounded-full bg-white/[0.05] px-2.5 py-1 text-[0.66rem] text-muted">Demo data</span>} />

      <div className="mt-4 grid gap-3 lg:grid-cols-[1fr_1.15fr]">
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
          <p className="text-xs text-muted">Recorded sales</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight">
            <Counter value={84500} prefix="KSh " />
          </p>
          <div className="mt-5 space-y-3">
            {funnel.map((f, i) => (
              <div key={f.k}>
                <div className="flex justify-between text-xs">
                  <span className="text-muted">{f.k}</span>
                  <span className="tabular-nums">{f.v}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(f.v / funnel[0].v) * 100}%` }}
                    transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full ${i === funnel.length - 1 ? 'bg-mint' : 'bg-mint/40'}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
          <p className="text-sm font-medium">Recently converted</p>
          <ul className="mt-3 divide-y divide-white/[0.05]">
            {recentSales.map(([ini, name, item, amount, hue, tag]) => (
              <li key={name} className="flex items-center gap-3 py-2.5">
                <Avatar initials={ini} hue={hue} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{name}</p>
                  <p className="truncate text-[0.7rem] text-muted">
                    {item}
                    {tag && <span className="ml-1.5 rounded bg-mint/10 px-1.5 py-px text-[0.6rem] text-mint">{tag}</span>}
                  </p>
                </div>
                <span className="text-sm font-semibold tabular-nums">{amount}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
