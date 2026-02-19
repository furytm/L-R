'use client'

import Image from 'next/image'

export default function CategoryGrid() {
  const categories = [
    { label: 'TOPS', image: '/images/category-tops.jpg' },
    { label: 'CO-ORDS', image: '/images/category-corduroys.jpg' },
    { label: 'DENIM', image: '/images/category-denim.jpg' },
    { label: 'BESTSELLERS', image: '/images/category-bestsellers.jpg' }
  ]

  return (
    <section className="w-full bg-white py-8">
      <div className="grid grid-cols-4 gap-0">
        {categories.map((category, idx) => (
          <div key={idx} className="relative h-80 group cursor-pointer overflow-hidden">
            <Image
              src={category.image}
              alt={category.label}
              fill
              className="object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 group-hover:bg-opacity-30 transition">
              <h3 className="text-white text-2xl font-light">{category.label}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
