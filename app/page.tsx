import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { FeaturedGifts } from "@/components/featured-gifts"
import { EmotionalSection } from "@/components/emotional-section"
import { FeedbackCarousel } from "@/components/feedback-carousel"
import { ProcessSteps } from "@/components/process-steps"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <FeaturedGifts />
      <EmotionalSection />
      <FeedbackCarousel />
      <ProcessSteps />
      <CtaSection />
      <Footer />
    </main>
  )
}
