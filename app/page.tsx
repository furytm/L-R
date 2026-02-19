'use client'

import Header from '@/components/Header'
import Navigation from '@/components/Navigation'
import HeroPromo from '@/components/sections/HeroPromo'
import TabNavigation from '@/components/sections/TabNavigation'
import SpringDresses from '@/components/sections/SpringDresses'
import DeliveryBanner from '@/components/sections/DeliveryBanner'
import BrandingSection from '@/components/sections/BrandingSection'
import ProductsGrid from '@/components/sections/ProductsGrid'
import InPostBanner from '@/components/sections/InPostBanner'
import AphroditeSection from '@/components/sections/AphroditeSection'
import AboutSection from '@/components/sections/AboutSection'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Navigation />
      <HeroPromo />
      <TabNavigation />
      <SpringDresses />
      <DeliveryBanner />
      <BrandingSection />
      <ProductsGrid />
      <InPostBanner />
      <AphroditeSection />
      <AboutSection />
      <Footer />
    </main>
  )
}
