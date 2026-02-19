'use client'

export default function Navigation() {
  const navItems = [
    'NEW ARRIVALS',
    'SALE',
    'CLOTHING',
    'DRESSES',
    'TOPS',
    'ATHLEISURE',
    'BEAUTY'
  ]

  return (
    <nav className="w-full bg-white border-b border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-6 overflow-x-auto py-3 text-xs font-medium text-[#3A3A3A] tracking-wider">
          {navItems.map((item) => (
            <button
              key={item}
              className="whitespace-nowrap text-[#3A3A3A] hover:text-[#8A6F63] transition duration-300 transform hover:scale-105"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
