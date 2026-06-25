import { AboutSection } from '@/components/about-section'
import { HeroSection } from '@/components/hero-section'
import { MarqueeStrip } from '@/components/marquee-strip'
import { MenuSection } from '@/components/menu-section'
import { OrderSection } from '@/components/order-section'
import { RecipesSection } from '@/components/recipes-section'
import { TestimonialsSection } from '@/components/testimonials-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import React from 'react'

const Home = () => {
    return (
        <div>
          {/* Header overlays the hero */}
          <div className="relative">
            <SiteHeader />
            <HeroSection />
          </div>
            <MarqueeStrip />
            <AboutSection />
            <MenuSection />
            <RecipesSection />
            <TestimonialsSection />
            <OrderSection />
            <SiteFooter />
        </div>
    )
}

export default Home