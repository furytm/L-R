'use client'

export default function AboutSection() {
  return (
    <section className="w-full bg-white py-16 border-b border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-4">
        {/* About Header */}
        <div className="mb-12 transition duration-500 transform hover:scale-105">
          <h2 className="text-center text-sm font-bold text-[#1C1C1C] tracking-widest mb-6 transition duration-300">ABOUT US</h2>
          <p className="text-center text-xs text-[#3A3A3A] leading-relaxed max-w-3xl mx-auto transition duration-300 hover:text-[#8A6F63]">
            LR is the generation-defining style source for every kind of IT girl. With the belief that elevated women's fashion should be available to all. From classic and timeless women's clothes to contemporary and cutting edge, designed with you in mind. Because we cater to the individual. No two people should ever be the same. Dress well this season with LR.
          </p>
        </div>
      </div>
    </section>
  )
}
