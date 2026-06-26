import React from 'react'

const ScreenLoader = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F7FAFC] select-none font-sans">
      
      <div className="relative flex items-center justify-center">
        {/* Outer spinner ring */}
        <div className="w-16 h-16 rounded-full border-2 border-[#DEE2E7] border-t-[#0D6EFD] border-r-[#0D6EFD] animate-spin" />
        
        {/* Center Brand Icon */}
        <div className="absolute w-9 h-9 bg-[#0D6EFD] rounded-lg flex items-center justify-center shadow-xs animate-pulse">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
      </div>

      {/* Loading text */}
      <div className="mt-5 text-[#505050] text-[14px] font-semibold tracking-wide animate-pulse">
        Initializing...
      </div>

    </div>
  )
}

export default ScreenLoader