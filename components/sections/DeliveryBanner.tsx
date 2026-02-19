'use client'

export default function DeliveryBanner() {
  return (
    <section className="w-full bg-white py-8 border-b border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-center gap-2 text-sm text-[#3A3A3A] font-light">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8" />
          </svg>
          <span className="tracking-wide">Next Day Delivery From £1.99</span>
        </div>
      </div>
    </section>
  )
}
