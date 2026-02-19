'use client'

import Image from 'next/image'

export default function AphroditeSection() {
  return (
    <section className="w-full bg-white">
      <div className="grid grid-cols-2">
        {/* Left Image */}
        <div className="relative h-96 overflow-hidden bg-gray-100 group">
          <Image
            src="/images/aphrodite-dress.jpg"
            alt="Aphrodite collection model"
            fill
            className="object-cover group-hover:scale-110 transition duration-500"
          />
        </div>

        {/* Right Content */}
        <div className="relative h-96 overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-end p-12 group">
          <h2 className="text-[#8A6F63] text-6xl font-light tracking-widest italic transition duration-500 transform group-hover:scale-110 group-hover:translate-x-4">APHRODITE</h2>
        </div>
      </div>
    </section>
  )
}
