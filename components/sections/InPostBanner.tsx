'use client'

export default function InPostBanner() {
  return (
    <section className="w-full bg-[#111111] py-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-center gap-4 text-white">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full border-2 border-yellow-400 flex items-center justify-center">
              <span className="text-yellow-400 text-xs font-bold">📦</span>
            </div>
            <span className="font-bold text-lg">InPost</span>
          </div>
          <span className="text-xs font-light tracking-widest">GET SOME INPOST LOCKER DELIVERY ONLY £1.99</span>
        </div>
      </div>
    </section>
  )
}
