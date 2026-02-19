'use client'

export default function NavTabs() {
  const tabs = [
    'NEW ARRIVALS',
    'SALE',
    'CLOTHING',
    'TRENDING',
    'WINTER',
    'DRESSES',
    'TOPS',
    'ATHLEISURE',
    'CO-ORDS',
    'COATS & JACKETS',
    'SHOES & ACCESSORIES',
    'BEAUTY',
    'PLT REWARDS'
  ]

  return (
    <nav className="w-full bg-white border-b border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-8 overflow-x-auto py-4 text-xs font-medium text-[#3A3A3A]">
          {tabs.map((tab) => (
            <button
              key={tab}
              className="whitespace-nowrap hover:text-[#8A6F63] transition text-[#3A3A3A]"
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
