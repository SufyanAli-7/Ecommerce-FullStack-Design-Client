import React from 'react'

const BottomFooter = () => {
  const year = new Date().getFullYear();
  return (
    <div className="w-full bg-[#EFF2F4] border-t border-gray-200 py-5 select-none">
      <div className="max-w-360 mx-auto px-4 md:px-8 xl:px-32.5 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left Side: Copyright */}
        <span className="text-[#505050] text-[15px] font-normal leading-5">
          &copy; { year } Ecommerce.
        </span>

        {/* Right Side: Language Dropdown Selection */}
        <div className="flex items-center gap-2.5 cursor-pointer hover:text-[#0D6EFD] text-[#505050] transition-colors group">
          {/* Custom micro US Flag SVG */}
          <svg className="w-5 h-3.5 rounded-xs shadow-xs border border-gray-300 shrink-0" viewBox="0 0 20 13">
            <rect width="20" height="13" fill="#B22234"/>
            <rect y="1" width="20" height="1" fill="#FFFFFF"/>
            <rect y="3" width="20" height="1" fill="#FFFFFF"/>
            <rect y="5" width="20" height="1" fill="#FFFFFF"/>
            <rect y="7" width="20" height="1" fill="#FFFFFF"/>
            <rect y="9" width="20" height="1" fill="#FFFFFF"/>
            <rect y="11" width="20" height="1" fill="#FFFFFF"/>
            <rect width="9" height="7" fill="#3C3B6E"/>
            <g fill="#FFFFFF">
              <circle cx="2" cy="2" r="0.4"/>
              <circle cx="4" cy="2" r="0.4"/>
              <circle cx="6" cy="2" r="0.4"/>
              <circle cx="8" cy="2" r="0.4"/>
              <circle cx="3" cy="3.5" r="0.4"/>
              <circle cx="5" cy="3.5" r="0.4"/>
              <circle cx="7" cy="3.5" r="0.4"/>
              <circle cx="2" cy="5" r="0.4"/>
              <circle cx="4" cy="5" r="0.4"/>
              <circle cx="6" cy="5" r="0.4"/>
              <circle cx="8" cy="5" r="0.4"/>
            </g>
          </svg>
          <span className="text-[15px] font-medium leading-5">English</span>
          <svg className="w-4 h-4 text-gray-500 group-hover:text-[#0D6EFD] transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default BottomFooter
