import { MotionConfig } from 'framer-motion'
import { AudienceSection } from './components/AudienceSection'
import { AutomationSection } from './components/AutomationSection'
import { EarlyAccessProvider } from './components/EarlyAccessProvider'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Navbar } from './components/Navbar'
import { Pricing } from './components/Pricing'
import { ProblemSection } from './components/ProblemSection'
import { ProductShowcase } from './components/ProductShowcase'
import { SolutionSection } from './components/SolutionSection'
import { WhyReachLoop } from './components/WhyReachLoop'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <EarlyAccessProvider>
        <a
          href="#main"
          className="sr-only z-[200] rounded-full bg-mint px-4 py-2 font-medium text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Hero />
          <ProblemSection />
          <SolutionSection />
          <ProductShowcase />
          <HowItWorks />
          <AutomationSection />
          <AudienceSection />
          <WhyReachLoop />
          <Pricing />
          <FinalCTA />
        </main>
        <Footer />
      </EarlyAccessProvider>
    </MotionConfig>
  )
}
