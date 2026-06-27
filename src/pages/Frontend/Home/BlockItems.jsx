import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from 'antd'
import softChairs from '../../../assets/Soft chairs.png'
import tableLamp from '../../../assets/Table Lamp.png'
import airMattress from '../../../assets/Air Mattress.png'
import kitchenJar from '../../../assets/Kitchen Jar.png'
import kitchenMixer from '../../../assets/Kitchen mixer.png'
import blenders from '../../../assets/Blenders.png'
import newspaperHolder from '../../../assets/Newspaper Holder.jpg'
import dragonTree from '../../../assets/Dragon Tree.png'
import bannerBg from '../../../assets/banner.jpg'

const BlockItems = ({ products: dbProducts = [] }) => {
  const navigate = useNavigate()
  const defaultProducts = [
    {
      id: 1,
      title: 'Soft chairs',
      price: 'From USD 19',
      image: softChairs,
    },
    {
      id: 2,
      title: 'Sofa & chair',
      price: 'From USD 19',
      image: tableLamp,
    },
    {
      id: 3,
      title: 'Kitchen dishes',
      price: 'From USD 19',
      image: airMattress,
    },
    {
      id: 4,
      title: 'Smart watches',
      price: 'From USD 19',
      image: kitchenJar,
    },
    {
      id: 5,
      title: 'Kitchen mixer',
      price: 'From USD 100',
      image: kitchenMixer,
    },
    {
      id: 6,
      title: 'Blenders',
      price: 'From USD 39',
      image: blenders,
    },
    {
      id: 7,
      title: 'Home appliance',
      price: 'From USD 19',
      image: newspaperHolder,
    },
    {
      id: 8,
      title: 'Coffee maker',
      price: 'From USD 10',
      image: dragonTree,
    },
  ];

  const displayProducts = dbProducts.length > 0 
    ? dbProducts.map(item => ({
        id: item._id || item.id,
        title: item.title,
        price: typeof item.price === 'number' ? `From USD ${item.price.toFixed(2)}` : item.price,
        image: item.image
      }))
    : defaultProducts;

  return (
    <div className="w-full bg-[#F7FAFC] py-2 lg:py-4 font-sans">
      <div className="max-w-360 mx-auto px-0 md:px-8 xl:px-32.5">
        
        {/* ========================================================================= */}
        {/* DESKTOP VIEW (lg and above): 2-Column Banner & 4x2 Grid Layout */}
        {/* ========================================================================= */}
        <div className="hidden lg:flex flex-row bg-white border border-[#DEE2E7] rounded-lg overflow-hidden select-none">
          
          {/* Left Banner Column */}
          <div
            className="w-70 shrink-0 relative bg-cover bg-center p-6 flex flex-col justify-start items-start pt-10"
            style={{ backgroundImage: `url(${bannerBg})` }}
          >
            <h2 className="text-[#1C1C1C] text-[20px] font-semibold tracking-tight max-w-37.5 leading-tight">
              Home and outdoor
            </h2>
            <Button
              type="default"
              className="bg-white text-[#1C1C1C] hover:text-[#0D6EFD] hover:bg-neutral-50 px-4 py-2 text-sm font-semibold rounded-lg shadow-sm border-none cursor-pointer mt-3 transition-colors duration-200 select-none inline-block w-fit h-auto"
            >
              Source now
            </Button>
          </div>

          {/* Right Product Grid (4 Columns x 2 Rows) */}
          <div className="flex-1 grid grid-cols-4 grid-rows-2">
            {displayProducts.map((item, index) => {
              // Borders mapping for 4-column 2-row layout:
              // - Right border: Column 1, 2, 3 (index % 4 !== 3)
              // - Bottom border: Row 1 (index < 4)
              const hasRightBorder = (index % 4) !== 3;
              const hasBottomBorder = index < 4;

              return (
                <div
                  key={item.id}
                  onClick={() => navigate(`/product/${item.id}`)}
                  className={`relative col-span-1 p-5 bg-white flex flex-row justify-between min-h-31.75 hover:bg-neutral-50 transition-colors duration-150 cursor-pointer ${
                    hasRightBorder ? 'border-r border-[#E3E8EE]' : ''
                  } ${
                    hasBottomBorder ? 'border-b border-[#E3E8EE]' : ''
                  }`}
                >
                  {/* Left Side Info */}
                  <div className="flex flex-col text-left justify-start max-w-[60%]">
                    <span className="text-[#1C1C1C] text-[16px] font-normal leading-tight">
                      {item.title}
                    </span>
                    <span className="text-[#8B96A5] text-[13px] font-normal mt-2 leading-none">
                      From
                    </span>
                    <span className="text-[#8B96A5] text-[13px] font-normal mt-1 leading-none">
                      {item.price.replace('From ', '')}
                    </span>
                  </div>
                  {/* Right Side Image */}
                  <div className="absolute right-3 bottom-3 w-20 h-20 flex items-end justify-end shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MOBILE/TABLET VIEW (below lg): Horizontal Scroll Row with Header/Footer */}
        {/* ========================================================================= */}
        <div className="lg:hidden w-full bg-white border-y border-[#DEE2E7] flex flex-col select-none">
          {/* Header row */}
          <div className="px-4 py-3.5 border-b border-[#DEE2E7]">
            <h2 className="text-base font-bold text-[#1C1C1C] leading-none">
              Home and outdoor
            </h2>
          </div>

          {/* Horizontal Scroll Row */}
          <div className="flex-row overflow-x-auto gap-0 scrollbar-none flex">
            {displayProducts.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/product/${item.id}`)}
                className="flex flex-col p-4 w-35 shrink-0 border-r border-[#E3E8EE] bg-white last:border-r-0 hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                {/* Product Image */}
                <div className="h-28 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                {/* Product Info */}
                <div className="flex flex-col text-center items-center mt-3 w-full">
                  <span className="text-[#1C1C1C] text-[14px] font-normal tracking-tight truncate w-full">
                    {item.title}
                  </span>
                  <span className="text-[#8B96A5] text-[13px] font-normal mt-1 w-full">
                    From USD {item.price.replace(/From |USD /g, '')}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Action Link */}
          <div className="px-4 py-3 flex items-center border-t border-[#DEE2E7]">
            <a
              href="#"
              className="text-[#0D6EFD] font-semibold text-[15px] flex items-center gap-2 hover:underline cursor-pointer select-none no-underline"
            >
              Source now
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}

export default BlockItems