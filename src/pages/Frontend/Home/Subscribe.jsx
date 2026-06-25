import React from 'react'
import { Input, Button } from 'antd'

const Subscribe = () => {
  return (
    <div className="w-full bg-[#EFF2F4] py-10 lg:py-14 select-none font-sans flex flex-col items-center justify-center border-t border-[#DEE2E7]">
      <div className="max-w-300 px-4 md:px-8 flex flex-col items-center text-center w-full">
        
        {/* Title */}
        <h2 className="text-[#1C1C1C] text-[18px] lg:text-[20px] font-semibold tracking-tight mb-2">
          Subscribe on our newsletter
        </h2>
        
        {/* Subtitle */}
        <p className="text-[#606060] text-[13px] lg:text-[16px] font-normal mb-6 max-w-112.5 leading-snug">
          Get daily news on upcoming promotions and weekly bestsellers
        </p>

        {/* Input and Subscribe Button */}
        <div className="flex flex-col sm:flex-row gap-2 items-stretch w-full max-w-85 sm:max-w-105">
          <div className="flex-1">
            <Input
              type="email"
              placeholder="Email"
              prefix={
                <svg className="w-5 h-5 text-[#8B96A5] mr-1.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }
              className="h-10 border-[#DEE2E7] focus:border-[#0D6EFD] rounded-lg bg-white shadow-xs font-sans text-[15px]"
            />
          </div>
          <Button
            size='large'
            type="primary"
            className="bg-[#0D6EFD] hover:bg-[#0052B4] text-white font-semibold h-10 px-5 rounded-lg border-none shadow-xs text-[15px] cursor-pointer transition-colors duration-150 shrink-0 font-sans"
          >
            Subscribe
          </Button>
        </div>

      </div>
    </div>
  )
}

export default Subscribe
