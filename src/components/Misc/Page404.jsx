import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Page404 = () => {
  const navigate = useNavigate()

  const handleGoBack = () => {
    navigate(-1)
  }

  return (
    <div className="w-full min-h-screen bg-[#F7FAFC] flex flex-col justify-center items-center px-4 py-12 select-none font-sans">
      
      {/* Brand logo container */}
      <div className="flex items-center gap-2.5 justify-center mb-6 select-none cursor-pointer" onClick={() => navigate('/')}>
        <div className="w-10 h-10 bg-[#0D6EFD] rounded-lg flex items-center justify-center shadow-xs">
          <svg className="w-5.5 h-5.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <span className="text-2xl font-bold tracking-tight text-[#8CB7F5] hover:text-[#0D6EFD] transition-colors">
          Brand
        </span>
      </div>

      {/* Main card */}
      <div className="w-full max-w-[420px] bg-white border border-[#DEE2E7] rounded-lg p-8 shadow-xs text-center">
        
        {/* Animated Warning Icon / 404 Visual */}
        <div className="flex justify-center mb-6 relative">
          <div className="w-20 h-20 bg-[#F7FAFC] rounded-full flex items-center justify-center border border-[#DEE2E7] text-[#0D6EFD]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>

        <h1 className="text-[72px] font-extrabold text-[#0D6EFD] leading-none mb-2">
          404
        </h1>
        <h2 className="text-[#1C1C1C] text-[20px] font-bold mb-3">
          Page Not Found
        </h2>
        <p className="text-[#505050] text-[14.5px] leading-relaxed mb-8">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <div className="flex flex-col gap-3">
          <Link
            to="/"
            className="w-full bg-[#0D6EFD] hover:bg-[#0D6EFD]/95 text-white font-semibold text-[15px] py-2.5 rounded-lg text-center shadow-xs transition-colors no-underline block"
          >
            Take Me Home
          </Link>
          <button
            onClick={handleGoBack}
            className="w-full border border-[#DEE2E7] hover:bg-[#F7FAFC] text-[#505050] hover:text-[#1C1C1C] font-semibold text-[15px] py-2.5 rounded-lg transition-colors cursor-pointer"
          >
            Go Back
          </button>
        </div>

        {/* Divider line */}
        <div className="w-full border-t border-[#DEE2E7] my-6"></div>

        {/* Support Link */}
        <p className="text-xs text-[#8B96A5]">
          If you believe this is an error, please{' '}
          <a href="mailto:support@example.com" className="text-[#0D6EFD] hover:underline no-underline font-medium">
            contact support
          </a>
        </p>
      </div>

    </div>
  )
}

export default Page404