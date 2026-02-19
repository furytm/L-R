'use client'

import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="w-full relative">
      <div className="relative h-96 bg-white">
        <Image
          src="/images/hero-model.jpg"
          alt="Hero model"
          fill
          className="object-cover"
          priority
        />
      </div>
    </section>
  )
}
