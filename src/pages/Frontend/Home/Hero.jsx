import React from 'react'
import { Button } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import heroBanner from '../../../assets/hero-banner.png'

const Hero = () => {
  const navigate = useNavigate()
  const { isAuth, user, handleLogout } = useAuth()
  const categories = [
    'Automobiles',
    'Clothes and wear',
    'Home interiors',
    'Computer and tech',
    'Tools, equipments',
    'Sports and outdoor',
    'Animal and pets',
    'Machinery tools',
    'More category'
  ];

  return (
    <div className="w-full bg-[#F7FAFC] md:py-5 font-sans">
      <div className="max-w-360 mx-auto px-0 md:px-8 xl:px-32.5">
        <div className="bg-[#F7FAFC] md:bg-white md:border md:border-[#DEE2E7] md:rounded-lg p-0 md:p-4 flex flex-col lg:flex-row gap-4 justify-center">
          
          {/* Left Sidebar: Categories List */}
          <div className="hidden lg:block lg:w-55 xl:w-62.5 shrink-0">
            <div className="flex flex-col gap-0.5">
              {categories.map((cat, idx) => (
                <a
                  key={idx}
                  href="#"
                  className={`px-3.5 py-2.5 rounded-lg text-[15px] no-underline transition-all duration-150 block select-none ${
                    cat === 'Automobiles'
                      ? 'bg-[#E5F1FF] text-[#1C1C1C] font-semibold'
                      : 'text-[#505050] hover:bg-[#EFF2F4] hover:text-[#1C1C1C]'
                  }`}
                >
                  {cat}
                </a>
              ))}
            </div>
          </div>

          {/* Middle Banner */}
          <div
            className="w-full lg:flex-1 lg:max-w-166.25 relative rounded-none overflow-hidden bg-[#A2E8DD] flex items-center min-h-55 sm:min-h-70 md:min-h-87.5 lg:min-h-95 bg-cover bg-no-repeat bg-right md:bg-center"
            style={{ backgroundImage: `url(${heroBanner})` }}
          >
            {/* Overlay/Content */}
            <div className="pl-6 pr-6 py-8 sm:pl-10 sm:py-10 md:pl-11 md:py-11 max-w-55 sm:max-w-70 md:max-w-85 flex flex-col items-start justify-center z-10">
              <span className="text-[#1C1C1C] text-sm sm:text-base md:text-lg lg:text-[20px] font-normal leading-normal select-none">
                Latest trending
              </span>
              <h1 className="text-[#1C1C1C] text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-bold mt-1 leading-tight select-none">
                Electronic items
              </h1>
              <Button
                type="default"
                className="mt-4 sm:mt-5 md:mt-6 bg-white hover:bg-neutral-50 text-[#1C1C1C] hover:text-[#0D6EFD] font-semibold px-4.5 py-2 h-auto border-none rounded-lg shadow-sm hover:shadow-xs transition-all duration-200 cursor-pointer select-none"
              >
                Learn more
              </Button>
            </div>
          </div>

          {/* Right Sidebar: Welcome & Promo Stack */}
          <div className="hidden lg:flex lg:flex-col w-50 shrink-0 justify-between gap-2.5">
            {/* Card 1: User Profile welcome card */}
            <div className="bg-[#E3F0FF] rounded-lg p-4 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                {/* Silhouette User Avatar */}
                <div className="w-11 h-11 bg-[#C7E1FF] rounded-full flex items-center justify-center text-white shrink-0 select-none">
                  <svg className="w-6 h-6 text-[#8CB7F5]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex flex-col text-[#1C1C1C] text-[15px] leading-tight select-none">
                  <span className="font-normal">Hi, {isAuth ? user.userName || user.name : 'user'}</span>
                  <span className="font-normal mt-0.5 text-neutral-600 text-xs">
                    {isAuth ? 'welcome back' : "let's get started"}
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2 mt-1">
                {isAuth ? (
                  <>
                    <Button
                      type="primary"
                      onClick={() => navigate('/dashboard')}
                      className="w-full bg-[#0D6EFD] hover:bg-[#0b5ed7] text-white text-sm font-semibold py-2 h-9 rounded-lg cursor-pointer transition-colors border-none shadow-none flex items-center justify-center select-none"
                    >
                      Dashboard
                    </Button>
                    <Button
                      type="default"
                      onClick={handleLogout}
                      className="w-full bg-white hover:bg-neutral-50 text-red-500 hover:text-red-650 border border-gray-200 text-sm font-semibold py-2 h-9 rounded-lg cursor-pointer transition-colors flex items-center justify-center select-none"
                    >
                      Log out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      type="primary"
                      onClick={() => navigate('/auth/register')}
                      className="w-full bg-[#0D6EFD] hover:bg-[#0b5ed7] text-white text-sm font-semibold py-2 h-9 rounded-lg cursor-pointer transition-colors border-none shadow-none flex items-center justify-center select-none"
                    >
                      Join now
                    </Button>
                    <Button
                      type="default"
                      onClick={() => navigate('/auth/login')}
                      className="w-full bg-white hover:bg-neutral-50 text-[#0D6EFD] hover:text-[#0D6EFD]/90 border border-gray-200 text-sm font-semibold py-2 h-9 rounded-lg cursor-pointer transition-colors flex items-center justify-center select-none"
                    >
                      Log in
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Card 2: Orange Promo Card */}
            <div className="bg-[#F38332] hover:brightness-105 transition-all duration-200 rounded-lg p-4.5 flex items-center min-h-23.75 cursor-pointer select-none">
              <p className="text-white text-sm sm:text-[15px] font-medium leading-5 max-w-45">
                Get US $10 off with a new supplier
              </p>
            </div>

            {/* Card 3: Teal Promo Card */}
            <div className="bg-[#55BDC3] hover:brightness-105 transition-all duration-200 rounded-lg p-4.5 flex items-center min-h-23.75 cursor-pointer select-none">
              <p className="text-white text-sm sm:text-[15px] font-medium leading-5 max-w-45">
                Send quotes with supplier preferences
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Hero