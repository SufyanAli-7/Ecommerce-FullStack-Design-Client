import React from 'react'

const Navbar = () => {
  return (
    <div className="hidden lg:flex w-full bg-white border-y border-[#E0E0E0] h-14 select-none">
      <div className="max-w-360 mx-auto px-4 md:px-8 xl:px-32.5 flex items-center justify-between w-full h-full">
        {/* Left Section: Navigation List */}
        <div className="flex items-center gap-7 h-full text-base font-medium text-[#1C1C1C]">
          {/* All Category */}
          <div className="flex items-center gap-2.5 cursor-pointer hover:text-[#0D6EFD] transition-colors group">
            <svg className="w-5 h-5 text-[#1C1C1C] group-hover:text-[#0D6EFD] transition-colors" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="leading-5">All category</span>
          </div>

          {/* Regular Links */}
          <a href="#" className="hover:text-[#0D6EFD] transition-colors leading-5 font-medium text-[#1C1C1C] no-underline">
            Hot offers
          </a>
          <a href="#" className="hover:text-[#0D6EFD] transition-colors leading-5 font-medium text-[#1C1C1C] no-underline">
            Gift boxes
          </a>
          <a href="#" className="hover:text-[#0D6EFD] transition-colors leading-5 font-medium text-[#1C1C1C] no-underline">
            Projects
          </a>
          <a href="#" className="hover:text-[#0D6EFD] transition-colors leading-5 font-medium text-[#1C1C1C] no-underline">
            Menu item
          </a>

          {/* Help Dropdown */}
          <div className="flex items-center gap-1 cursor-pointer hover:text-[#0D6EFD] transition-colors">
            <span className="leading-5">Help</span>
            <svg className="w-4 h-4 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Right Section: Configuration Panel */}
        <div className="flex items-center gap-8 h-full text-base font-medium text-[#1C1C1C]">
          {/* Currency/Language Dropdown */}
          <div className="flex items-center gap-1 cursor-pointer hover:text-[#0D6EFD] transition-colors">
            <span className="leading-5">English, USD</span>
            <svg className="w-4 h-4 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {/* Ship to Dropdown */}
          <div className="flex items-center gap-2 cursor-pointer hover:text-[#0D6EFD] transition-colors">
            <span className="leading-5">Ship to</span>
            {/* Custom Germany Flag SVG */}
            <svg className="w-5.5 h-4 rounded-xs shadow-xs border border-gray-100 shrink-0" viewBox="0 0 3 2">
              <rect width="3" height="2" fill="#FFCE00"/>
              <rect width="3" height="1.333" fill="#DD0000"/>
              <rect width="3" height="0.667" fill="#000000"/>
            </svg>
            <svg className="w-4 h-4 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
