import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import InfoSection from '../components/InfoSection'
import AboutSection from '../components/AboutSection'
import MediaSection from '../components/MediaSection'
import TestimonialsSection from '../components/TestimonialsSection'
import PricingSection from '../components/PricingSection'
import FAQSection from '../components/FAQSection'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import ScrollToTopButton from '../components/ScrollToTopButton'
import { applyThemeMode, resolveThemeMode } from '../lib/theme-preference'
import { useThemeStore } from '../store/themeStore'
import { useMarketingReveal } from '../lib/marketing'
import '../lib/marketing.css'

function Home() {
  useMarketingReveal()

  useEffect(() => {
    applyThemeMode('dark')
    return () => {
      const { preference } = useThemeStore.getState()
      applyThemeMode(resolveThemeMode(preference))
    }
  }, [])

  return (
    <div className="home">
      <a className="mkt-skip" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <InfoSection />
        <AboutSection />
        <MediaSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  )
}

export default Home
