import React from 'react'
import service1 from '../../../assets/services1.png'
import service2 from '../../../assets/services2.png'
import service3 from '../../../assets/services3.png'
import service4 from '../../../assets/services4.png'

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Source from Industry Hubs',
      image: service1,
      icon: (
        <svg className="w-6 h-6 text-[#1C1C1C]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
    },
    {
      id: 2,
      title: 'Customize Your Products',
      image: service2,
      icon: (
        <svg className="w-6 h-6 text-[#1C1C1C]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
        </svg>
      ),
    },
    {
      id: 3,
      title: 'Fast, reliable shipping by ocean or air',
      image: service3,
      icon: (
        <svg className="w-6 h-6 text-[#1C1C1C]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
        </svg>
      ),
    },
    {
      id: 4,
      title: 'Product monitoring and inspection',
      image: service4,
      icon: (
        <svg className="w-6 h-6 text-[#1C1C1C]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full bg-[#F7FAFC] py-4 lg:py-6 font-sans">
      <div className="max-w-360 mx-auto px-4 md:px-8 xl:px-32.5">
        
        {/* Title */}
        <h2 className="text-[#1C1C1C] text-[18px] lg:text-[24px] font-semibold tracking-tight mb-5 lg:mb-6 text-left">
          Our extra services
        </h2>

        {/* 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E3E8EE] rounded-lg overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-200 cursor-pointer select-none"
            >
              {/* Header Cover Image with Overlapping Round Badge */}
              <div className="relative h-30 w-full overflow-visible">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Round Overlay Icon Badge (Blue color #D6ECFF / text #1C1C1C) */}
                <div className="w-14 h-14 bg-[#D6ECFF] border-4 border-white rounded-full flex items-center justify-center absolute right-6 -bottom-7 shadow-md">
                  {item.icon}
                </div>
              </div>

              {/* Text/Content Area - Matches attached screenshot layout */}
              <div className="p-5 pt-6 pb-7 text-left bg-white flex flex-col justify-start">
                <h3 className="text-[#1C1C1C] text-[16px] font-medium leading-snug max-w-[75%]">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Services
