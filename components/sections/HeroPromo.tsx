'use client'

import Image from 'next/image'

export default function HeroPromo() {
  return (
    <section className="w-full bg-white">
      {/* 2x2 Grid */}
      <div className="grid grid-cols-2 gap-0">
        {/* Top Left - Hero Left */}
        <div className="relative w-full h-screen overflow-hidden bg-gray-100 group">
          <Image
            src="/images/hero-left.jpg"
            alt="Hero left model"
            fill
            className="object-cover group-hover:scale-110 transition duration-500"
            priority
          />
        </div>

        {/* Top Right - Hero Right with Promo */}
        <div className="relative w-full h-screen overflow-hidden bg-gray-100 flex items-center justify-center group">
          <Image
            src="/images/hero-right.jpg"
            alt="Hero right model"
            fill
            className="object-cover group-hover:scale-110 transition duration-500"
            priority
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 transition duration-300 group-hover:bg-black/30">
            <h2 className="text-white text-5xl font-light mb-2 transition duration-500 transform group-hover:scale-105">25% OFF OR MORE*</h2>
            <p className="text-white text-sm font-light tracking-widest transition duration-500 transform group-hover:translate-y-1">+ GET EXTRA 10% OFF</p>
            <p className="text-white text-sm font-light tracking-widest transition duration-500 transform group-hover:translate-y-1">CODE: STYLE10</p>
          </div>
        </div>

        {/* Bottom Left - Hero Bottom Left */}
        <div className="relative w-full h-screen overflow-hidden bg-gray-100 group">
          <Image
            src="/images/hero-bottom-left.jpg"
            alt="Hero bottom left model"
            fill
            className="object-cover group-hover:scale-110 transition duration-500"
            priority
          />
        </div>

        {/* Bottom Right - Hero Bottom Right */}
        <div className="relative w-full h-screen overflow-hidden bg-gray-100 group">
          <Image
            src="/images/hero-bottom-right.jpg"
            alt="Hero bottom right model"
            fill
            className="object-cover group-hover:scale-110 transition duration-500"
            priority
          />
        </div>
      </div>
    </section>
  )
}
