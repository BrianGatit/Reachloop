# ReachLoop: Landing Page

Marketing site for **ReachLoop**: *Every Lead Deserves a Follow-Up. Every Follow-Up Creates an Opportunity.*
ReachLoop helps businesses manage customer inquiries, follow up on potential buyers, and turn more
conversations into sales.

Built with React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

## Run it

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build at http://localhost:4173
npm run lint      # oxlint
```

## Design system

| Token | Value | Use |
|---|---|---|
| `ink` | `#0B1220` | Page background |
| `navy` | `#101827` | Surfaces, app windows |
| `mint` | `#34D399` | Brand accent, primary actions |
| `mint-soft` | `#A7F3D0` | Highlights, serif accents |
| `muted` | `#94A3B8` | Secondary text |

Typography: **Geist** (UI and headlines), **Instrument Serif** italic (editorial accent words),
**Geist Mono** (eyebrows and labels). Tokens live in `src/index.css` under `@theme`.

Brand idea: *the loop*: the logo is an open loop catching a lead, echoed by the orbit in the final CTA.

## Page structure

Short copy; every section ends in one call to action.

| Section | Component | CTA → destination |
|---|---|---|
| Nav | `Navbar.tsx` | Platform / Solutions / How It Works / Pricing / About · Log In · Get Started |
| Hero | `Hero.tsx` | Start Growing → dialog · Explore How It Works → `#how-it-works` |
| Problem | `ProblemSection.tsx` | Stop Losing Customers → dialog |
| Solutions (bento) | `SolutionSection.tsx` | Start Growing → dialog |
| Platform (4 tabs) | `ProductShowcase.tsx` | Explore the Platform → dialog |
| How it works | `HowItWorks.tsx` | See It in Action → `#platform` |
| Automation | `AutomationSection.tsx` | Automate My Follow-Ups → dialog |
| Audience | `AudienceSection.tsx` | Find Your Fit → dialog |
| Why / About | `WhyReachLoop.tsx` | Switch to ReachLoop → dialog |
| Pricing (proposed) | `Pricing.tsx` | Plan buttons → dialog with plan |
| Final CTA | `FinalCTA.tsx` | Start Growing with ReachLoop · Talk to Our Team |

## Placeholders to implement before launch

Search the code for `TODO(launch)`.

1. **Access dialog** (`EarlyAccessProvider.tsx` → `onSubmit`): connect early access, sign-in and
   demo requests to a real endpoint. Today it confirms on screen that **nothing was sent**.
2. **Sign In**: replace the dialog with the real app sign-in URL once accounts exist.
3. **Talk to Our Team / Contact**: replace with a real contact or scheduling destination.
4. **Pricing** (`Pricing.tsx`): shows proposed launch prices (KSh 0 / 999 / 2,499). Confirm before launch.
5. **Legal pages and social links**: currently show a "coming soon" toast.

## What is real and what is demonstration

- All dashboard numbers, customers and conversations are **illustrative demo data**, labelled on
  the page.
- The product previews are interactive in the browser only (search, filter, edit, mark as
  followed up, send check-in). Nothing is sent anywhere.
- **WhatsApp connection and message drafting are marked "In development"**. The page does not
  claim any live integration or AI automation.

## Accessibility and motion

- Semantic landmarks, skip link, labelled tabs/tabpanels, dialog with Escape-to-close and focus
  return, visible focus rings.
- `prefers-reduced-motion` is respected: Framer Motion runs with `reducedMotion="user"`, CSS
  animations are disabled, counters jump straight to their final values.
- Horizontal overflow is clipped at the root, so decorative glows can't widen the mobile
  layout viewport.
