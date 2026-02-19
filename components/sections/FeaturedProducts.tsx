'use client'

import Image from 'next/image'

export default function FeaturedProducts() {
  const products = [
    { title: 'Product 1', image: '/images/category-tops.jpg' },
    { title: 'Product 2', image: '/images/category-corduroys.jpg' },
    { title: 'Product 3', image: '/images/category-denim.jpg' },
    { title: 'Product 4', image: '/images/category-bestsellers.jpg' }
  ]

  return (
    <section className="w-full bg-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-4 gap-4">
          {products.map((product, idx) => (
            <div key={idx} className="relative h-80 bg-[#EAEAEA] group cursor-pointer overflow-hidden">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
