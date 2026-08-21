import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { EmergencyCTA } from '@/components/sections/EmergencyCTA'
import { TrustIndicators } from '@/components/sections/TrustIndicators'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { WhyChooseUs } from '@/components/sections/WhyChooseUs'
import { ProcessSection } from '@/components/sections/ProcessSection'
import { ServiceAreasSection } from '@/components/sections/ServiceAreasSection'
import { Reviews } from '@/components/sections/Reviews'
import { FAQSection } from '@/components/sections/FAQSection'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { MapSection } from '@/components/sections/MapSection'
import { buildFAQSchema, buildLocalBusinessSchema } from '@/lib/schema'
import { homepageFAQs } from '@/data/faqs'
import { reviews } from '@/data/reviews'
import { SITE } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Locksmith Near Me Sanford FL | Daniel Cerda — 24/7, 20-Min Response',
  description:
    'Locked out in Sanford FL? Call (917) 203-4678 — Daniel Cerda Locksmith is 20 min away, 24/7. Car lockouts, home lockouts, rekeying, car key replacement, smart locks. Licensed & insured. #1 local locksmith.',
  keywords:
    'locksmith near me, locksmith sanford fl, emergency locksmith near me, 24 hour locksmith near me, car locksmith near me, car key replacement near me, locksmith close to me, mobile locksmith near me, residential locksmith near me, commercial locksmith near me, lock repair near me, key duplication near me, local locksmith, auto locksmith near me, locksmith near me open now',
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    title: 'Locksmith Near Me Sanford FL | Daniel Cerda — 24/7',
    description:
      'Locked out in Sanford FL? Call (917) 203-4678 — 20-min response, 24/7. Car lockouts, home lockouts, rekeying, key replacement. Licensed & insured.',
    url: SITE.url,
    type: 'website',
  },
}

export default function HomePage() {
  const faqSchema = buildFAQSchema(homepageFAQs)
  // Pass real reviews so the JSON-LD includes aggregateRating + review array.
  // Nested reviews don't require itemReviewed — Google validates them correctly.
  const localBusinessSchema = buildLocalBusinessSchema(reviews.slice(0, 3))

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <EmergencyCTA />
      <TrustIndicators />
      <ServicesGrid />
      <WhyChooseUs />
      <ProcessSection />
      <ServiceAreasSection />
      <Reviews />
      <FAQSection />
      <MapSection />
      <ContactCTA />
    </>
  )
}
