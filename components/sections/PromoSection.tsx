'use client'

import Image from 'next/image'

export default function PromoSection() {
  return (
    <section className="w-full bg-white">
      {/* InPost Banner */}
      <div className="w-full bg-[#111111] px-8 py-4 flex items-center justify-between">
        <div className="text-white text-lg font-bold">InPost</div>
        <p className="text-white text-sm font-light">GET YOUR INPOST LOCKER DELIVERY ONLY £1.99</p>
      </div>

      {/* Promo Content */}
      <div className="grid grid-cols-2 gap-0">
        {/* Left - Image */}
        <div className="relative h-96 bg-[#EAEAEA]">
          <Image
            src="/images/promo-section.jpg"
            alt="Aphrodite Collection"
            fill
            className="object-cover"
          />
        </div>

        {/* Right - Image */}
        <div className="relative h-96 bg-[#EAEAEA]">
          <Image
            src="/images/promo-section.jpg"
            alt="Aphrodite Collection"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-white text-4xl font-light tracking-wider">APHRODITE</h2>
          </div>
        </div>
      </div>

      {/* Brand Name */}
      <div className="w-full bg-white py-12 px-4 text-center">
        <h1 className="text-6xl font-serif text-[#8A6F63] italic">PrettyLittleThing</h1>
      </div>
    </section>
  )
}
