import { Navigation } from './components/Navigation'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { ServicesSection } from './components/ServicesSection'
import { FireSolutionsSection } from './components/FireSolutionsSection'
import { BenefitsSection } from './components/BenefitsSection'
import { GallerySection } from './components/GallerySection'
import { VideoGallerySection } from './components/VideoGallerySection'
import { CtaBanner } from './components/CtaBanner'
import { Footer } from './components/Footer'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { siteContent } from './content/siteContent'

function App() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-white">
      <Navigation content={siteContent} />
      <main>
        <HeroSection content={siteContent} />
        <VideoGallerySection content={siteContent} mode="featured" />
        <AboutSection content={siteContent} />
        <ServicesSection content={siteContent} />
        <FireSolutionsSection content={siteContent} />
        <BenefitsSection content={siteContent} />
        <GallerySection content={siteContent} />
        <VideoGallerySection content={siteContent} mode="gallery" />
        <CtaBanner content={siteContent} />
      </main>
      <Footer content={siteContent} />
      <FloatingWhatsApp content={siteContent} />
    </div>
  )
}

export default App
