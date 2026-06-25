import React from 'react'
import { Input, Select, Button } from 'antd'
import services1 from '../../../assets/services1.png'

const { TextArea } = Input

const SendRequests = () => {
  return (
    <div className="w-full bg-[#F7FAFC] py-2 lg:py-4 font-sans">
      <div className="max-w-360 mx-auto px-0 md:px-8 xl:px-32.5">
        
        <div
          className="w-full relative lg:rounded-lg overflow-hidden bg-cover bg-center flex flex-col lg:flex-row justify-between items-start p-6 lg:p-10 select-none gap-6 lg:gap-0"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(0, 115, 230, 0.9) 0%, rgba(0, 195, 255, 0.75) 100%), url(${services1})`
          }}
        >
          {/* Left Text Column */}
          <div className="max-w-110 text-left flex flex-col justify-start text-white">
            <h2 className="text-[18px] lg:text-[32px] font-semibold leading-tight tracking-tight text-white max-w-70 lg:max-w-none">
              An easy way to send requests to all suppliers
            </h2>
            <p className="hidden lg:block text-[#FFFFFF]/90 text-[14px] lg:text-[16px] font-normal mt-3 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.
            </p>
            {/* Mobile Only Inquiry Button */}
            <Button
              type="primary"
              size="large"
              className="lg:hidden! mt-4 bg-[#0D6EFD] hover:bg-[#0052B4] text-white font-semibold h-9 px-4 rounded-lg border-none shadow-[0_4px_12px_rgba(13,110,253,0.35)] text-[14px] cursor-pointer transition-colors duration-150 w-fit font-sans"
            >
              Send inquiry
            </Button>
          </div>

          {/* Right Form Card - Hidden on Mobile */}
          <div className="hidden lg:flex bg-white rounded-lg p-5 lg:p-7 shadow-sm max-w-122.5 w-full flex-col gap-4 text-left">
            <h3 className="text-[#1C1C1C] text-[18px] lg:text-[20px] font-semibold tracking-tight leading-none mb-1">
              Send quote to suppliers
            </h3>

            {/* Item needed input */}
            <Input
              size="large"
              placeholder="What item you need?"
              className="w-full border-[#DEE2E7] hover:border-[#0D6EFD] focus:border-[#0D6EFD] rounded-lg font-sans h-10 text-[15px]"
            />

            {/* Details textarea */}
            <TextArea
              rows={3}
              placeholder="Type more details"
              className="w-full border-[#DEE2E7] hover:border-[#0D6EFD] focus:border-[#0D6EFD] rounded-lg font-sans text-[15px] resize-none"
            />

            {/* Quantity and unit select row */}
            <div className="flex flex-row gap-3 w-full items-stretch">
              <Input
                size="large"
                placeholder="Quantity"
                className="w-[60%] border-[#DEE2E7] hover:border-[#0D6EFD] focus:border-[#0D6EFD] rounded-lg font-sans h-10 text-[15px]"
              />
              <Select
                size="large"
                defaultValue="Pcs"
                options={[
                  { value: 'Pcs', label: 'Pcs' },
                  { value: 'Litres', label: 'Litres' },
                  { value: 'Kgs', label: 'Kgs' },
                ]}
                className="w-[40%] hover:border-[#0D6EFD] focus:border-[#0D6EFD] font-sans h-10 text-[15px]"
              />
            </div>

            {/* Submit button */}
            <Button
              type="primary"
              size='large'
              className="bg-[#0D6EFD] hover:bg-[#0052B4] text-white font-semibold h-10 px-5 rounded-lg border-none shadow-xs text-[15px] cursor-pointer transition-colors duration-150 w-fit font-sans"
            >
              Send inquiry
            </Button>
          </div>

        </div>

      </div>
    </div>
  )
}

export default SendRequests