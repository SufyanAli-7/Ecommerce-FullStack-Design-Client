import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ProductCardGrid = ({ product }) => {
  const navigate = useNavigate()
  const [isFavorite, setIsFavorite] = useState(false)

  // Render stars based on rating
  const ratingValue = product.rating || 5
  const roundedRating = Math.round(ratingValue)

  return (
    <div
      onClick={() => navigate(`/product/${product._id || product.id}`)}
      className="bg-white border border-[#E3E8EE] rounded-lg p-4 flex flex-col justify-between relative hover:shadow-md transition-all duration-200 cursor-pointer select-none font-sans min-h-77.5 w-full"
    >
      
      {/* Top Image Container */}
      <div className="h-40 lg:h-44 flex items-center justify-center bg-white relative w-full mb-3">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain hover:scale-102 transition-transform duration-200"
        />
        
        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            setIsFavorite(!isFavorite)
          }}
          className={`absolute top-0 right-0 w-9 h-9 border border-[#DEE2E7] rounded-lg flex items-center justify-center shadow-xs cursor-pointer transition-colors ${
            isFavorite ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white hover:bg-neutral-50 text-[#0D6EFD]'
          }`}
        >
          <svg className="w-5 h-5" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>
      </div>

      {/* Product Information */}
      <div className="flex flex-col text-left flex-1 justify-between">
        
        {/* Price and Old Price */}
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-[#1C1C1C] text-[16px] lg:text-[18px] font-semibold leading-tight">
              ${product.price.toFixed(2)}
            </span>
            {product.oldPrice && (
              <span className="text-[#8B96A5] text-[13px] lg:text-[14px] font-normal line-through">
                ${product.oldPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Ratings row */}
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex gap-0.5">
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
            <span className="text-[#FF9017] text-[13px] font-medium leading-none">
              {product.ratingValue || '7.5'}
            </span>
          </div>

          {/* Title Description */}
          <h4 className="text-[#606060] text-[14px] lg:text-[15px] font-normal leading-snug mt-2 line-clamp-2 h-10 overflow-hidden">
            {product.title}
          </h4>
        </div>

      </div>

    </div>
  )
}

export default ProductCardGrid
