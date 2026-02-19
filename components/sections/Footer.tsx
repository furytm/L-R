'use client'

import Image from 'next/image'
import { Instagram, Facebook, Music } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-[#EAEAEA]">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 gap-12">
          {/* Left - Information */}
          <div>
            <h4 className="font-semibold text-[#1C1C1C] mb-4 text-sm">INFORMATION</h4>
            <ul className="space-y-2 text-xs text-[#8A6F63] hover:text-[#1C1C1C] transition">
              <li><a href="#" className="hover:text-[#1C1C1C] transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#1C1C1C] transition">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-[#1C1C1C] transition">Sitemap</a></li>
            </ul>
          </div>

          {/* Right - Social */}
          <div className="flex flex-col items-end">
            <h4 className="font-semibold text-[#1C1C1C] mb-4 text-sm">SOCIAL</h4>
            <div className="flex gap-6">
              <a href="#" className="text-[#1C1C1C] hover:text-[#8A6F63] transition duration-300 transform hover:scale-125">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-[#1C1C1C] hover:text-[#8A6F63] transition duration-300 transform hover:scale-125">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-[#1C1C1C] hover:text-[#8A6F63] transition duration-300 transform hover:scale-125">
                <Music size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section with Logo and Copyright */}
      <div className="flex flex-col items-center justify-center py-8 border-t border-[#EAEAEA]">
        <Image
          src="/images/lr-logo.jpg"
          alt="LR Logo"
          width={50}
          height={50}
          className="w-12 h-12 mb-4 transition duration-500 transform hover:scale-125"
        />
        <p className="text-xs text-[#3A3A3A]">© 2024 LR. All rights reserved.</p>
      </div>
    </footer>
  )
}
