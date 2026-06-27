import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ProductCardList = ({ product }) => {
  const navigate = useNavigate()
  const [isFavorite, setIsFavorite] = useState(false)

  // Render stars based on rating
  const ratingValue = product.rating || 5
  const roundedRating = Math.round(ratingValue)

  return (
    <div
      onClick={() => navigate(`/product/${product._id || product.id}`)}
      className="bg-white border border-[#E3E8EE] rounded-lg p-3 lg:p-5 flex flex-row justify-between relative hover:shadow-md transition-all duration-200 cursor-pointer select-none font-sans gap-3 lg:gap-6 text-left w-full"
    >
      
      {/* Left Image Column */}
      <div className="w-24 h-24 lg:w-48 lg:h-48 bg-[#FAFAFA] flex items-center justify-center rounded-lg border border-[#E3E8EE]/40 shrink-0 overflow-hidden select-none">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-[90%] max-w-[90%] object-contain hover:scale-102 transition-transform duration-200"
        />
      </div>

      {/* Middle Info Column */}
      <div className="flex-1 flex flex-col justify-between lg:justify-start text-left pr-0 lg:pr-10 py-0.5">
        
        <div>
          {/* Title */}
          <h3 className="text-[#1C1C1C] text-[14px] lg:text-[18px] font-semibold leading-tight hover:text-[#0D6EFD] transition-colors line-clamp-2">
            {product.title}
          </h3>

          {/* Price Row */}
          <div className="flex items-baseline gap-2 mt-1 lg:mt-2">
            <span className="text-[#1C1C1C] text-[16px] lg:text-[20px] font-bold leading-tight">
              ${product.price.toFixed(2)}
            </span>
            {product.oldPrice && (
              <span className="text-[#8B96A5] text-[13px] lg:text-[15px] font-normal line-through">
                ${product.oldPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Ratings, Orders, Shipping Info */}
          <div className="flex flex-row items-center gap-x-2 gap-y-1 mt-1 lg:mt-2 text-[12px] lg:text-[14px] text-[#8B96A5]">
            <div className="flex items-center gap-1">
              {/* Star icons (hidden on mobile to match mobile screenshot) */}
              <div className="hidden lg:flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className={`w-3.5 h-3.5 ${i < roundedRating ? 'text-[#FF9017]' : 'text-[#DEE2E7]'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              {/* Mobile Star Icon */}
              <svg className="w-3.5 h-3.5 text-[#FF9017] lg:hidden" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>

              <span className="text-[#FF9017] font-semibold leading-none ml-0.5">
                {product.ratingValue || '7.5'}
              </span>
            </div>
            <span>•</span>
            <span>{product.ordersCount || 154} orders</span>
            <span className="hidden lg:inline">•</span>
            <span className="text-[#00B517] font-medium hidden lg:inline">Free Shipping</span>
          </div>

          {/* Mobile Only Free Shipping Line */}
          <div className="lg:hidden text-[#00B517] font-medium text-[12px] mt-0.5">
            Free Shipping
          </div>

          {/* Product Description (hidden on mobile) */}
          <p className="text-[#505050] text-[15px] font-normal leading-relaxed mt-3 max-w-162.5 line-clamp-2 hidden lg:block">
            {product.description || 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'}
          </p>
        </div>

        {/* View Details Link (hidden on mobile) */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            navigate(`/product/${product._id || product.id}`)
          }}
          className="text-[#0D6EFD] text-[15px] font-semibold hover:underline mt-4 block w-fit no-underline lg:block"
        >
          View details
        </a>

      </div>

      {/* Far Right Action Column (Favorite Heart - hidden on mobile) */}
      <div className="absolute top-5 right-5 hidden lg:block">
        <button
          onClick={(e) => {
            e.stopPropagation()
            setIsFavorite(!isFavorite)
          }}
          className={`w-9 h-9 border border-[#DEE2E7] rounded-lg flex items-center justify-center shadow-xs cursor-pointer transition-colors ${
            isFavorite ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white hover:bg-neutral-50 text-[#0D6EFD]'
          }`}
        >
          <svg className="w-5 h-5" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>
      </div>

    </div>
  )
}

export default ProductCardList
