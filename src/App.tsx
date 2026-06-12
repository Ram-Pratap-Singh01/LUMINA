import { useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

import { useLenis } from '@/hooks/useLenis'
import { LoadingScreen } from '@/components/LoadingScreen'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'

import { HeroSection } from '@/sections/HeroSection'
import { AboutSection } from '@/sections/AboutSection'
import { ServicesSection } from '@/sections/ServicesSection'
import { ProcessSection } from '@/sections/ProcessSection'
import { FeaturedProjectsSection } from '@/sections/FeaturedProjectsSection'
import { BeforeAfterSection } from '@/sections/BeforeAfterSection'
import { TestimonialsSection } from '@/sections/TestimonialsSection'
import { SocialLinksSection } from '@/sections/SocialLinksSection'
import { FAQSection } from '@/sections/FAQSection'
import { ContactSection } from '@/sections/ContactSection'

// Register GSAP plugins once
gsap.registerPlugin(ScrollTrigger)

function App() {
  const [isLoading, setIsLoading] = useState(true)

  // Initialize Lenis smooth scroll
  useLenis()

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      <Navigation />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <FeaturedProjectsSection />
        <BeforeAfterSection />
        <TestimonialsSection />
        <SocialLinksSection />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  )
}

export default App
