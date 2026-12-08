import type { LeadStatus } from '../../data/content'

const styles: Record<LeadStatus, string> = {
  New: 'bg-sky/10 text-sky ring-sky/25',
  'Follow-up due': 'bg-amber/10 text-amber ring-amber/25',
  Interested: 'bg-mint/10 text-mint ring-mint/30',
  Converted: 'bg-mint text-ink ring-mint',
}

export function StatusBadge({ status, className = '' }: { status: LeadStatus; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[0.68rem] font-medium whitespace-nowrap ring-1 ring-inset ${styles[status]} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${status === 'Converted' ? 'bg-ink' : 'bg-current'}`} />
      {status}
    </span>
  )
}
