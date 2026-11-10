import Hero from '../sections/Hero'
import About from '../sections/About'
import SignalsWork from '../sections/SignalsWork'
import Highlights from '../sections/Highlights'
import Benefits from '../sections/Benefits'
import HowItWorks from '../sections/HowItWorks'
import Markets from '../sections/Markets'
import PlatformFeatures from '../sections/PlatformFeatures'
import Audience from '../sections/Audience'
import Security from '../sections/Security'
import Testimonials from '../sections/Testimonials'
import Faq from '../sections/Faq'
import FinalCta from '../sections/FinalCta'
import { pageMeta } from '../lib/meta'

export const metadata = pageMeta({
  title: 'Mirevuno AI - Official AI Trading Platform',
  description:
    'Mirevuno AI - a global online trading platform. Trade crypto, forex, shares and more with AI-powered analysis and round-the-clock access.',
  path: '/',
})

// Homepage follows the approved content document section by section,
// with a member testimonials section added before the FAQs.
export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <SignalsWork />
      <Highlights />
      <Benefits />
      <HowItWorks />
      <Markets />
      <PlatformFeatures />
      <Audience />
      <Security />
      <Testimonials />
      <Faq />
      <FinalCta />
    </main>
  )
}
