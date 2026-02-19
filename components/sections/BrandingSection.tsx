'use client'

import Image from 'next/image'

export default function BrandingSection() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center justify-center gap-6 mb-12">
          <Image
            src="/images/lr-logo.jpg"
            alt="LR Logo"
            width={100}
            height={100}
            className="w-24 h-24 transition duration-500 transform hover:scale-125 hover:rotate-3"
          />
          <p className="text-center text-lg text-[#3A3A3A] italic font-light transition duration-500 transform hover:scale-105">
            The Style Source for Every Kind of <span className="font-medium">IT Girl.</span>
          </p>
        </div>
      </div>
    </section>
  )
}
