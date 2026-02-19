'use client'

import Image from 'next/image'
import { Search, User, ShoppingCart } from 'lucide-react'

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Centered Logo */}
        <div className="flex justify-center mb-6">
          <Image
            src="/images/lr-logo.jpg"
            alt="LR Logo"
            width={80}
            height={80}
            className="w-20 h-20"
          />
        </div>

        {/* Navigation Bar */}
        <div className="flex items-center justify-between gap-8">
          {/* Left - Account */}
          <button className="text-[#1C1C1C] text-sm font-medium hover:text-[#8A6F63] transition duration-300 transform hover:scale-105 flex items-center gap-2 whitespace-nowrap">
            <User size={20} />
            <span>ACCOUNT</span>
          </button>

          {/* Center - Search Bar */}
          <div className="flex-1">
            <div className="flex items-center bg-white border border-[#EAEAEA] rounded-lg px-4 py-2">
              <input
                type="text"
                placeholder="SEARCH"
                className="w-full bg-transparent outline-none text-[#3A3A3A] text-sm"
              />
              <Search size={20} className="text-[#3A3A3A] ml-2" />
            </div>
          </div>

          {/* Right - Cart Icon */}
          <button className="text-[#1C1C1C] text-sm font-medium hover:text-[#8A6F63] transition duration-300 transform hover:scale-110 whitespace-nowrap">
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}
