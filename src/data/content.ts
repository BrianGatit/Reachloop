/**
 * Site copy and sample data.
 *
 * IMPORTANT: every customer, conversation and number in this file is
 * ILLUSTRATIVE DEMO DATA used to show the product interface. None of it
 * represents real customers or real ReachLoop results.
 */

export const TAGLINE = 'Every Lead Deserves a Follow-Up. Every Follow-Up Creates an Opportunity.'

export const navLinks = [
  { label: 'Platform', href: '#platform' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
] as const

export type LeadStatus = 'New' | 'Follow-up due' | 'Interested' | 'Converted'

export interface SampleCustomer {
  name: string
  initials: string
  interest: string
  source: 'WhatsApp' | 'Instagram' | 'Web form' | 'Walk-in'
  status: LeadStatus
  lastContact: string
  hue: string
}

export const sampleCustomers: SampleCustomer[] = [
  {
    name: 'Wanjiru Mwangi',
    initials: 'WM',
    interest: 'Linen dress · Size M',
    source: 'WhatsApp',
    status: 'Follow-up due',
    lastContact: '2 days ago',
    hue: 'from-emerald-300 to-teal-500',
  },
  {
    name: 'Fatuma Hassan',
    initials: 'FH',
    interest: 'Abaya · Size L',
    source: 'Instagram',
    status: 'New',
    lastContact: '12 min ago',
    hue: 'from-rose-200 to-pink-400',
  },
  {
    name: 'Kevin Odhiambo',
    initials: 'KO',
    interest: 'White sneakers · 43',
    source: 'WhatsApp',
    status: 'Interested',
    lastContact: 'Yesterday',
    hue: 'from-lime-200 to-emerald-400',
  },
  {
    name: 'Achieng Otieno',
    initials: 'AO',
    interest: 'Ankara two-piece',
    source: 'Walk-in',
    status: 'Converted',
    lastContact: 'Yesterday',
    hue: 'from-amber-200 to-orange-400',
  },
  {
    name: 'Brian Kiprotich',
    initials: 'BK',
    interest: 'Gift shirt',
    source: 'Web form',
    status: 'Follow-up due',
    lastContact: '3 days ago',
    hue: 'from-sky-200 to-indigo-400',
  },
  {
    name: 'Njeri Kamau',
    initials: 'NK',
    interest: 'Kitenge skirt',
    source: 'Instagram',
    status: 'Interested',
    lastContact: '4 days ago',
    hue: 'from-violet-200 to-purple-400',
  },
]

export const problems = [
  { no: '01', title: 'Missed Opportunities', body: 'Interested customers never hear back.' },
  { no: '02', title: 'Scattered Conversations', body: 'Chats, emails and notes all over the place.' },
  { no: '03', title: 'Inconsistent Contact', body: 'Customers hear from you once, then silence.' },
  { no: '04', title: 'Lost Repeat Sales', body: 'They buy once and never come back.' },
] as const

export const steps = [
  { no: '01', title: 'Capture', body: 'Every inquiry in one place.', artifact: 'Instagram inquiry → new lead' },
  { no: '02', title: 'Understand', body: 'See what each customer wants.', artifact: 'Linen dress · Size M · Interested' },
  { no: '03', title: 'Engage', body: 'Follow up at the right time.', artifact: 'Follow-up approved · 10:00' },
  { no: '04', title: 'Grow', body: 'Close sales. Win repeat buyers.', artifact: 'Sale recorded · KSh 3,200' },
] as const

export const workflow = [
  { key: 'inquiry', title: 'Customer Inquiry', detail: '“Is the green wrap dress available in M?”', actor: 'customer' },
  { key: 'captured', title: 'Lead Captured', detail: 'Name, number and source saved automatically.', actor: 'system' },
  { key: 'interest', title: 'Interest Identified', detail: 'Wrap dress · Green · Size M.', actor: 'system' },
  { key: 'recommended', title: 'Follow-up Recommended', detail: 'No reply in 24h? A friendly draft is ready.', actor: 'ai' },
  { key: 'approval', title: 'Business Approval', detail: 'You review and approve. Nothing sends without you.', actor: 'human' },
  { key: 'sent', title: 'WhatsApp Message Sent', detail: 'Sent from your business number on schedule.', actor: 'system' },
  { key: 'responds', title: 'Customer Responds', detail: '“Yes please, I’ll pick it up Saturday!”', actor: 'customer' },
  { key: 'purchase', title: 'Purchase Recorded', detail: 'Sale logged. Customer added to repeat journeys.', actor: 'system' },
] as const

export type WorkflowActor = (typeof workflow)[number]['actor']

export const comparisons = [
  { manual: 'Chats scattered across phones and notebooks', reach: 'Every customer in one place' },
  { manual: 'Remembering who to follow up', reach: 'Smart follow-up reminders' },
  { manual: 'Writing every message from scratch', reach: 'Message drafts you approve' },
  { manual: 'Guessing what turned into a sale', reach: 'Clear conversion tracking' },
  { manual: 'Customers buy once and vanish', reach: 'Win-back and repeat sales' },
] as const

export interface Plan {
  name: string
  price: string
  blurb: string
  features: string[]
  cta: string
  recommended?: boolean
}

export const plans: Plan[] = [
  {
    name: 'Free',
    price: '0',
    blurb: 'Get organized.',
    features: ['Customer management', 'Limited active leads', 'Manual reminders', 'Basic dashboard'],
    cta: 'Start free',
  },
  {
    name: 'Starter',
    price: '999',
    blurb: 'Never miss a follow-up.',
    features: ['More active leads', 'Follow-up automation', 'Message suggestions', 'WhatsApp (when eligible)', 'Basic analytics'],
    cta: 'Start growing',
    recommended: true,
  },
  {
    name: 'Growth',
    price: '2,499',
    blurb: 'Grow with your team.',
    features: ['Higher lead limits', 'Advanced workflows', 'Team members', 'Customer segments', 'Advanced analytics'],
    cta: 'Choose Growth',
  },
]
