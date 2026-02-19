'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function TabNavigation() {
  const [activeTab, setActiveTab] = useState('NEW ARRIVALS')

  const tabs = ['NEW ARRIVALS', 'TRENDING', 'BESTSELLERS']

  const products = {
    'NEW ARRIVALS': [
      { image: '/images/new-arrivals-1.jpg', label: 'NEW ARRIVALS' },
      { image: '/images/new-arrivals-2.jpg', label: 'NEW ARRIVALS' },
      { image: '/images/new-arrivals-3.jpg', label: 'NEW ARRIVALS' }
    ],
    'TRENDING': [
      { image: '/images/trending-1.jpg', label: 'TRENDING' },
      { image: '/images/trending-2.jpg', label: 'TRENDING' },
      { image: '/images/trending-3.jpg', label: 'TRENDING' }
    ],
    'BESTSELLERS': [
      { image: '/images/bestsellers-1.jpg', label: 'BESTSELLERS' },
      { image: '/images/bestsellers-2.jpg', label: 'BESTSELLERS' },
      { image: '/images/bestsellers-3.jpg', label: 'BESTSELLERS' }
    ]
  }

  return (
    <section className="w-full bg-white py-8">
      {/* Tab Buttons */}
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <div className="flex items-center justify-center gap-12 border-b border-[#EAEAEA] pb-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-xs font-medium tracking-widest transition duration-300 transform hover:scale-105 ${
                activeTab === tab
                  ? 'text-[#1C1C1C] border-b-2 border-[#8A6F63] pb-6'
                  : 'text-[#3A3A3A] hover:text-[#8A6F63]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-3 gap-6">
          {products[activeTab].map((product, idx) => (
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
