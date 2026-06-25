import React from 'react'
import aeFlag from '../../../assets/Arabic Emirates.png'
import auFlag from '../../../assets/Australia.png'
import usFlag from '../../../assets/United States.png'
import ruFlag from '../../../assets/Russia.png'
import itFlag from '../../../assets/Italy.png'
import dkFlag from '../../../assets/Denmark.png'
import frFlag from '../../../assets/France.png'
import cnFlag from '../../../assets/China.png'
import gbFlag from '../../../assets/Great Britain.png'

const Country = () => {
  const regions = [
    {
      id: 1,
      name: 'Arabic Emirates',
      url: 'shopname.ae',
      flag: aeFlag,
    },
    {
      id: 2,
      name: 'Australia',
      url: 'shopname.ae',
      flag: auFlag,
    },
    {
      id: 3,
      name: 'United States',
      url: 'shopname.ae',
      flag: usFlag,
    },
    {
      id: 4,
      name: 'Russia',
      url: 'shopname.ru',
      flag: ruFlag,
    },
    {
      id: 5,
      name: 'Italy',
      url: 'shopname.it',
      flag: itFlag,
    },
    {
      id: 6,
      name: 'Denmark',
      url: 'denmark.com.dk',
      flag: dkFlag,
    },
    {
      id: 7,
      name: 'France',
      url: 'shopname.com.fr',
      flag: frFlag,
    },
    {
      id: 8,
      name: 'Arabic Emirates',
      url: 'shopname.ae',
      flag: aeFlag,
    },
    {
      id: 9,
      name: 'China',
      url: 'shopname.ae',
      flag: cnFlag,
    },
    {
      id: 10,
      name: 'Great Britain',
      url: 'shopname.co.uk',
      flag: gbFlag,
    },
  ];

  return (
    <div className="w-full bg-[#F7FAFC] pt-4 pb-10 lg:pt-6 lg:pb-14 font-sans">
      <div className="max-w-360 mx-auto px-4 md:px-8 xl:px-32.5">
        
        {/* Title */}
        <h2 className="text-[#1C1C1C] text-[18px] lg:text-[24px] font-semibold tracking-tight mb-5 lg:mb-6 text-left">
          Suppliers by region
        </h2>

        {/* 5-Column Responsive Grid */}
        <div className="grid grid-cols-2 gap-y-4.5 gap-x-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {regions.map((item) => (
            <div
              key={item.id}
              className="flex flex-row items-center gap-3.5 hover:opacity-85 cursor-pointer select-none"
            >
              {/* Flag Image from Assets */}
              <img
                src={item.flag}
                alt={item.name}
                className="w-7 h-5 rounded-xs shadow-xs border border-gray-100 shrink-0 object-cover"
              />

              {/* Region Details */}
              <div className="flex flex-col text-left">
                <span className="text-[#1C1C1C] text-[14px] lg:text-[15px] font-normal leading-tight">
                  {item.name}
                </span>
                <span className="text-[#8B96A5] text-[12px] font-normal leading-none mt-1">
                  {item.url}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Country