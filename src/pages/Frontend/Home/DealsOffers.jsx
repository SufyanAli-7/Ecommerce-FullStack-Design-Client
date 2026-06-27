import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import product1 from '../../../assets/Product1.png'
import product2 from '../../../assets/Product2.png'
import product3 from '../../../assets/Product3.png'
import product4 from '../../../assets/Product4.png'
import product5 from '../../../assets/Product5.png'

const DealsOffers = ({ deals: dbDeals = [] }) => {
  const navigate = useNavigate()
  // Countdown timer state initialized to 4 days, 13 hours, 34 minutes, 56 seconds
  const [timeLeft, setTimeLeft] = useState({ days: 4, hours: 13, minutes: 34, seconds: 56 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        if (days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
          clearInterval(interval);
          return prev;
        }
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num) => String(num).padStart(2, '0');

  const defaultDeals = [
    {
      id: 1,
      title: 'Smart watches',
      discount: '-25%',
      image: product1,
    },
    {
      id: 2,
      title: 'Laptops',
      discount: '-15%',
      image: product2,
    },
    {
      id: 3,
      title: 'GoPro cameras',
      discount: '-40%',
      image: product3,
    },
    {
      id: 4,
      title: 'Headphones',
      discount: '-25%',
      image: product4,
    },
    {
      id: 5,
      title: 'Canon camreras', // Maintained exact mockup text
      discount: '-25%',
      image: product5,
    },
  ];

  const displayDeals = dbDeals.length > 0 
    ? dbDeals.map(item => ({
        id: item._id || item.id,
        title: item.title,
        discount: item.oldPrice ? `-${Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100)}%` : '-20%',
        image: item.image
      }))
    : defaultDeals;

  return (
    <div className="w-full bg-[#F7FAFC] py-2 lg:py-4 font-sans">
      <div className="max-w-360 mx-auto px-0 md:px-8 xl:px-32.5">
        
        {/* ========================================================================= */}
        {/* DESKTOP VIEW (lg and above): 6-Column Grid Layout with Dividers */}
        {/* ========================================================================= */}
        <div className="hidden lg:grid grid-cols-12 bg-white border border-[#DEE2E7] rounded-lg overflow-hidden select-none">
          
          {/* Left Timer Column */}
          <div className="col-span-3 p-6 border-r border-[#E3E8EE] flex flex-col justify-start gap-5">
            <div>
              <h2 className="text-[20px] font-semibold text-[#1C1C1C] tracking-tight leading-snug">
                Deals and offers
              </h2>
              <p className="text-[15px] font-normal text-[#8B96A5] mt-1 leading-normal">
                Hygiene equipments
              </p>
            </div>
            
            {/* Timer boxes */}
            <div className="flex flex-row gap-1.5 mt-0">
              {/* Days Box */}
              <div className="flex flex-col items-center justify-center w-11 h-12 bg-[#606060] rounded-sm">
                <span className="text-[16px] font-bold text-white leading-none">
                  {formatNumber(timeLeft.days)}
                </span>
                <span className="text-[10px] font-normal text-white mt-1 leading-none">
                  Days
                </span>
              </div>
              {/* Hour Box */}
              <div className="flex flex-col items-center justify-center w-11 h-12 bg-[#606060] rounded-sm">
                <span className="text-[16px] font-bold text-white leading-none">
                  {formatNumber(timeLeft.hours)}
                </span>
                <span className="text-[10px] font-normal text-white mt-1 leading-none">
                  Hour
                </span>
              </div>
              {/* Min Box */}
              <div className="flex flex-col items-center justify-center w-11 h-12 bg-[#606060] rounded-sm">
                <span className="text-[16px] font-bold text-white leading-none">
                  {formatNumber(timeLeft.minutes)}
                </span>
                <span className="text-[10px] font-normal text-white mt-1 leading-none">
                  Min
                </span>
              </div>
              {/* Sec Box */}
              <div className="flex flex-col items-center justify-center w-11 h-12 bg-[#606060] rounded-sm">
                <span className="text-[16px] font-bold text-white leading-none">
                  {formatNumber(timeLeft.seconds)}
                </span>
                <span className="text-[10px] font-normal text-white mt-1 leading-none">
                  Sec
                </span>
              </div>
            </div>
          </div>

          {/* Product Columns (5 Columns) */}
          <div className="col-span-9 grid grid-cols-5">
            {displayDeals.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/product/${item.id}`)}
                className="col-span-1 p-4 flex flex-col items-center justify-between text-center min-h-58.75 border-r border-[#E3E8EE] hover:bg-neutral-50 transition-colors duration-150 last:border-r-0 cursor-pointer"
              >
                <div className="h-32 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <div className="flex flex-col items-center mt-2.5">
                  <span className="text-[#1C1C1C] text-[14px] font-normal tracking-tight">
                    {item.title}
                  </span>
                  <span className="bg-[#FFE3E3] text-[#EB001B] text-[13px] font-semibold px-3 py-0.5 rounded-full mt-2.5 inline-block">
                    {item.discount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MOBILE/TABLET VIEW (below lg): Horizontal Scroll Layout */}
        {/* ========================================================================= */}
        <div className="lg:hidden w-full bg-white border-y border-[#DEE2E7] py-3.5 flex flex-col select-none">
          {/* Header Row */}
          <div className="flex items-center justify-between px-4 pb-3 border-b border-[#DEE2E7]">
            <div className="flex flex-col">
              <h2 className="text-base font-bold text-[#1C1C1C] leading-tight">
                Deals and offers
              </h2>
              <p className="text-[13px] font-normal text-[#8B96A5] mt-0.5">
                Electronic equipments
              </p>
            </div>
            
            {/* Timer (Hour, Min, Sec only on mobile with light background) */}
            <div className="flex flex-row gap-1">
              {/* Hour Box */}
              <div className="flex flex-col items-center justify-center w-9.5 h-9.5 bg-[#EFF2F4] rounded-sm">
                <span className="text-[13px] font-bold text-[#1C1C1C] leading-none">
                  {formatNumber(timeLeft.hours)}
                </span>
                <span className="text-[9px] font-normal text-[#8B96A5] mt-0.5 leading-none">
                  Hour
                </span>
              </div>
              {/* Min Box */}
              <div className="flex flex-col items-center justify-center w-9.5 h-9.5 bg-[#EFF2F4] rounded-sm">
                <span className="text-[13px] font-bold text-[#1C1C1C] leading-none">
                  {formatNumber(timeLeft.minutes)}
                </span>
                <span className="text-[9px] font-normal text-[#8B96A5] mt-0.5 leading-none">
                  Min
                </span>
              </div>
              {/* Sec Box */}
              <div className="flex flex-col items-center justify-center w-9.5 h-9.5 bg-[#EFF2F4] rounded-sm">
                <span className="text-[13px] font-bold text-[#1C1C1C] leading-none">
                  {formatNumber(timeLeft.seconds)}
                </span>
                <span className="text-[9px] font-normal text-[#8B96A5] mt-0.5 leading-none">
                  Sec
                </span>
              </div>
            </div>
          </div>

          {/* Horizontal Scroll Products Row */}
          <div className="flex flex-row overflow-x-auto gap-0 scrollbar-none mt-1">
            {displayDeals.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/product/${item.id}`)}
                className="flex flex-col items-center justify-between text-center p-4 w-35 shrink-0 border-r border-[#E3E8EE] bg-white last:border-r-0 hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                <div className="h-28 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="flex flex-col items-center mt-2">
                  <span className="text-[#1C1C1C] text-[13px] font-normal tracking-tight truncate w-full">
                    {item.title}
                  </span>
                  <span className="bg-[#FFE3E3] text-[#EB001B] text-[11px] font-semibold px-2 py-0.5 rounded-full mt-2 inline-block">
                    {item.discount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default DealsOffers