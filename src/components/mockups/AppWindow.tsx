import { BarChart3, Bell, Home, MessageCircle, Settings, Users, Workflow } from 'lucide-react'
import type { ReactNode } from 'react'
import { LogoMark } from '../ui/Logo'

interface AppWindowProps {
  title: string
  children: ReactNode
  active?: 'home' | 'customers' | 'followups' | 'whatsapp' | 'analytics'
  className?: string
  sidebar?: boolean
  right?: ReactNode
}

const nav = [
  { key: 'home', icon: Home, label: 'Overview' },
  { key: 'customers', icon: Users, label: 'Customers' },
  { key: 'followups', icon: Workflow, label: 'Follow-ups' },
  { key: 'whatsapp', icon: MessageCircle, label: 'Conversations' },
  { key: 'analytics', icon: BarChart3, label: 'Analytics' },
] as const

/** Realistic desktop-app chrome used by every product mockup. */
export function AppWindow({ title, children, active = 'home', className = '', sidebar = true, right }: AppWindowProps) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-navy/95 shadow-[var(--shadow-float)] ${className}`}
      aria-hidden="true"
    >
      {/* title bar */}
      <div className="flex h-10 items-center gap-3 border-b border-white/[0.07] bg-ink/60 px-4">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto flex h-6 max-w-[60%] min-w-0 items-center gap-2 rounded-md bg-white/[0.04] px-3 font-mono text-[0.62rem] text-muted">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
          <span className="truncate">app.reachloop.co · {title}</span>
        </div>
        <div className="flex items-center gap-2 text-muted">
          {right}
          <Bell className="h-3.5 w-3.5" />
        </div>
      </div>

      <div className="flex">
        {sidebar && (
          <div className="hidden w-[52px] shrink-0 flex-col items-center gap-1.5 border-r border-white/[0.06] bg-ink/30 py-3 sm:flex">
            <LogoMark className="mb-2 h-6 w-6" />
            {nav.map(({ key, icon: Icon, label }) => (
              <span
                key={key}
                title={label}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                  active === key ? 'bg-mint/15 text-mint' : 'text-muted/70'
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
            ))}
            <span className="mt-auto flex h-8 w-8 items-center justify-center text-muted/60">
              <Settings className="h-4 w-4" />
            </span>
          </div>
        )}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}
