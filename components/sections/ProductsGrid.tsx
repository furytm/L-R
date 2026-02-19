'use client'

import Image from 'next/image'

export default function ProductsGrid() {
  const products = [
    { label: 'TOPS', image: '/images/collection-tops.jpg' },
    { label: 'CO-ORDS', image: '/images/collection-corduroys.jpg' },
    { label: 'DENIM', image: '/images/collection-denim.jpg' },
    { label: 'BESTSELLERS', image: '/images/collection-bestsellers.jpg' }
  ]

  return (
    <section className="w-full bg-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-4 gap-0">
          {products.map((product, idx) => (
            <div key={idx} className="relative h-80 group cursor-pointer overflow-hidden transition-all duration-300">
              <Image
                src={product.image}
                alt={product.label}
                fill
                className="object-cover group-hover:scale-125 transition duration-500"
              />
              <div className="absolute inset-0 flex items-end justify-start p-6 bg-gradient-to-t from-black/40 to-transparent group-hover:from-black/60 transition duration-300">
                <h3 className="text-white text-xl font-light tracking-wide transition duration-500 transform group-hover:translate-x-2">{product.label}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
