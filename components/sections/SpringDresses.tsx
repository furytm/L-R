'use client'

import Image from 'next/image'

export default function SpringDresses() {
  return (
    <section className="w-full bg-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 gap-6 mb-12">
          {/* Spring */}
          <div className="relative h-72 group cursor-pointer overflow-hidden">
            <Image
              src="/images/spring-collection.jpg"
              alt="Spring Collection"
              fill
              className="object-cover group-hover:scale-125 transition duration-500"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition duration-300">
              <h3 className="text-white text-4xl font-light tracking-widest transition duration-500 transform group-hover:scale-110">SPRING</h3>
            </div>
          </div>

          {/* Dresses */}
          <div className="relative h-72 group cursor-pointer overflow-hidden">
            <Image
              src="/images/dresses-collection.jpg"
              alt="Dresses Collection"
              fill
              className="object-cover group-hover:scale-125 transition duration-500"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition duration-300">
              <h3 className="text-white text-4xl font-light tracking-widest transition duration-500 transform group-hover:scale-110">DRESSES</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
