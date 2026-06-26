import React, { useState, useEffect } from 'react'
import { Breadcrumb, Rate, Button } from 'antd'
import { Link, useNavigate, useParams } from 'react-router-dom'

// Import cloth images (1.jpg to 7.jpg)
import cloth1 from '@/assets/1.jpg'
import cloth2 from '@/assets/2.jpg'
import cloth3 from '@/assets/3.jpg'
import cloth4 from '@/assets/4.jpg'
import cloth5 from '@/assets/5.jpg'
import cloth6 from '@/assets/6.jpg'
import cloth7 from '@/assets/7.jpg'

// Import product assets for widgets
import product1 from '@/assets/Product1.png'
import product2 from '@/assets/Product2.png'
import product3 from '@/assets/Product3.png'
import product4 from '@/assets/Product4.png'
import product5 from '@/assets/Product5.png'
import softChairs from '@/assets/Soft chairs.png'

const ProductDetailPage = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [activeImgIndex, setActiveImgIndex] = useState(0)
  const [activeTab, setActiveTab] = useState('description')
  const [isFavorite, setIsFavorite] = useState(false)
  const [readMore, setReadMore] = useState(false)

  // Scroll to top on route change
  useEffect(() => {
    setActiveImgIndex(0)
    window.scrollTo(0, 0)
  }, [id])

  // Local assets list for main clothing gallery
  const clothingImages = [cloth1, cloth2, cloth3, cloth4, cloth5, cloth6, cloth7]

  // Similar items list for mobile view
  const similarProducts = [
    { id: 1, title: 'T-shirts with multiple colors, for men', price: 10.30, image: cloth2 },
    { id: 2, title: 'Summer cotton polo shirt gray classic', price: 12.95, image: cloth1 },
    { id: 3, title: 'Men winter jacket bomber warm windproof', price: 34.00, image: cloth3 },
    { id: 4, title: 'Men slim fit fashion shirt blue contrast', price: 15.50, image: cloth4 },
    { id: 5, title: 'Formal blazers sets luxury suit jacket', price: 89.00, image: cloth5 },
    { id: 6, title: 'Sports active t-shirt sweat absorbent', price: 9.99, image: cloth6 },
  ]

  // Related products list for desktop view
  const relatedProducts = [
    { id: 1, title: 'Xiaomi Redmi 8 Original', priceMin: 32.00, priceMax: 40.00, image: product1 },
    { id: 2, title: 'Xiaomi Redmi 8 Original', priceMin: 32.00, priceMax: 40.00, image: product2 },
    { id: 3, title: 'Xiaomi Redmi 8 Original', priceMin: 32.00, priceMax: 40.00, image: product3 },
    { id: 4, title: 'Xiaomi Redmi 8 Original', priceMin: 32.00, priceMax: 40.00, image: product4 },
    { id: 5, title: 'Xiaomi Redmi 8 Original', priceMin: 32.00, priceMax: 40.00, image: product5 },
    { id: 6, title: 'Xiaomi Redmi 8 Original', priceMin: 32.00, priceMax: 40.00, image: softChairs },
  ]

  // You may like products sidebar list (desktop)
  const sidebarSuggestions = [
    { id: 1, title: 'Men Blazers Sets Elegant Formal', priceMin: 7.00, priceMax: 99.50, image: cloth5 },
    { id: 2, title: 'Men Shirt Sleeve Polo Contrast', priceMin: 7.00, priceMax: 99.50, image: cloth4 },
    { id: 3, title: 'Apple Watch Series Space Gray', priceMin: 7.00, priceMax: 99.50, image: product1 },
    { id: 4, title: 'Basketball Crew Socks Long Stuff', priceMin: 7.00, priceMax: 99.50, image: product4 },
    { id: 5, title: 'New Summer Men\'s castrol T-Shirts', priceMin: 7.00, priceMax: 99.50, image: cloth2 },
  ]

  // Carousel handlers for mobile view
  const handlePrevImage = () => {
    setActiveImgIndex((prev) => (prev === 0 ? clothingImages.length - 1 : prev - 1))
  }

  const handleNextImage = () => {
    setActiveImgIndex((prev) => (prev === clothingImages.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className="w-full bg-[#F7FAFC] font-sans flex flex-col min-h-screen">

      {/* ========================================================================= */}
      {/* MOBILE-ONLY NAVIGATION HEADER */}
      {/* ========================================================================= */}
      <div className="lg:hidden w-full bg-white flex items-center justify-between px-4 py-3 border-b border-[#DEE2E7]">
        <button
          onClick={() => navigate('/products')}
          className="text-[#1C1C1C] hover:text-[#0D6EFD] cursor-pointer flex items-center"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <div className="flex items-center gap-5 text-[#1C1C1C]">
          <Link to="/cart" className="text-[#1C1C1C] hover:text-[#0D6EFD]">
            <svg className="w-6 h-6 cursor-pointer hover:text-[#0D6EFD]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
          </Link>
          <svg className="w-6 h-6 cursor-pointer hover:text-[#0D6EFD]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
          </svg>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* DESKTOP BREADCRUMBS */}
      {/* ========================================================================= */}
      <div className="max-w-360 mx-auto px-4 md:px-8 xl:px-32.5 w-full flex-1 flex flex-col">

        {/* Breadcrumb strip (desktop only) */}
        <div className="hidden lg:block py-4">
          <Breadcrumb
            items={[
              { title: <Link to="/">Home</Link> },
              { title: <Link to="/products">Clothings</Link> },
              { title: <span className="text-[#8B96A5]">Men's wear</span> },
              { title: <span className="text-[#8B96A5]">Summer clothing</span> },
            ]}
            className="font-sans text-[14px]"
          />
        </div>

        {/* ========================================================================= */}
        {/* MAIN PRODUCT AREA (Responsive columns layout) */}
        {/* ========================================================================= */}
        <div className="w-full bg-white border border-[#DEE2E7] lg:rounded-lg p-0 lg:p-6 flex flex-col lg:flex-row gap-6 justify-between select-none">

          {/* 1. Left Gallery Column */}
          <div className="w-full lg:w-[380px] xl:w-[380px] flex flex-col shrink-0">
            {/* Main Preview Box */}
            <div className="w-full aspect-square lg:h-[380px] xl:h-[380px] bg-[#F7FAFC] lg:border border-[#DEE2E7] lg:rounded-lg flex items-center justify-center p-4 relative select-none">
              <img
                src={clothingImages[activeImgIndex]}
                alt="Product Preview"
                className="max-h-[90%] max-w-[90%] object-contain"
              />

              {/* Mobile next/prev arrows */}
              <div className="absolute bottom-4 right-4 flex gap-2 lg:hidden">
                <button
                  onClick={handlePrevImage}
                  className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center text-white cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>
                <button
                  onClick={handleNextImage}
                  className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center text-white cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Desktop thumbnails list */}
            <div className="hidden lg:flex flex-row gap-2.5 mt-3 overflow-x-auto pb-1 select-none">
              {clothingImages.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setActiveImgIndex(i)}
                  className={`w-14 h-14 border rounded-md p-0.5 cursor-pointer flex items-center justify-center shrink-0 bg-white transition-all ${activeImgIndex === i
                      ? 'border-[#1C1C1C] border-2 shadow-xs'
                      : 'border-[#DEE2E7] hover:border-[#0D6EFD]'
                    }`}
                >
                  <img src={img} alt={`Thumbnail ${i}`} className="max-h-[95%] max-w-[95%] object-contain" />
                </div>
              ))}
            </div>
          </div>

          {/* 2. Middle Information Column */}
          <div className="flex-1 px-4 lg:px-0 text-left">
            {/* Stock status tag */}
            <div className="flex items-center gap-1.5 text-[#00B517] text-[15px] font-semibold">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>In stock</span>
            </div>

            {/* Product Title */}
            <h1 className="text-[#1C1C1C] text-[18px] lg:text-[22px] font-bold mt-1.5 leading-snug">
              Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle
            </h1>

            {/* Rating and orders metrics summary */}
            <div className="flex items-center gap-x-2.5 gap-y-1.5 flex-wrap mt-2 text-[14px] text-[#8B96A5]">
              <div className="flex items-center gap-1">
                {/* 4.5 Stars */}
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((stars) => (
                    <svg
                      key={stars}
                      className={`w-4 h-4 ${stars <= 4 ? 'text-[#FF9017]' : 'text-[#DEE2E7]'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-[#FF9017] font-semibold ml-0.5">9.3</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a.75.75 0 01-1.074-.765 7.99 7.99 0 001.257-3.241C3.04 15.525 2.1 13.87 2.1 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                </svg>
                <span>32 reviews</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                </svg>
                <span>154 sold</span>
              </div>
            </div>

            {/* Price bracket tiers */}
            <div className="w-full bg-[#FFF0DF] border-y border-[#FFD5A4]/40 mt-3 p-3 lg:p-4 grid grid-cols-3 divide-x divide-[#FFD5A4]/60">
              <div className="flex flex-col text-left pr-4">
                <span className="text-[#FF9017] text-[18px] lg:text-[20px] font-bold leading-none">$98.00</span>
                <span className="text-[#505050] text-[13px] font-normal mt-1 leading-none">50-100 pcs</span>
              </div>
              <div className="flex flex-col text-left px-4">
                <span className="text-[#1C1C1C] text-[18px] lg:text-[20px] font-semibold leading-none">$90.00</span>
                <span className="text-[#505050] text-[13px] font-normal mt-1 leading-none">100-700 pcs</span>
              </div>
              <div className="flex flex-col text-left pl-4">
                <span className="text-[#1C1C1C] text-[18px] lg:text-[20px] font-semibold leading-none">$78.00</span>
                <span className="text-[#505050] text-[13px] font-normal mt-1 leading-none">700+ pcs</span>
              </div>
            </div>

            {/* Mobile View Primary Inquiry Action Banner */}
            <div className="flex items-center gap-3 lg:hidden mt-4">
              <Button
                type="primary"
                onClick={() => { }}
                className="flex-1 bg-[#0D6EFD] border-none text-[15px] font-semibold h-11 rounded-lg animate-none"
              >
                Send inquiry
              </Button>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`w-11 h-11 border border-[#DEE2E7] rounded-lg flex items-center justify-center shrink-0 shadow-xs cursor-pointer ${isFavorite ? 'bg-red-50 text-red-500 border-red-200' : 'bg-white text-[#0D6EFD]'
                  }`}
              >
                <svg className="w-6 h-6" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </button>
            </div>

            {/* Specifications list table */}
            <div className="mt-4.5 flex flex-col gap-2.5 text-[15px]">
              <div className="grid grid-cols-3 max-w-[450px]">
                <span className="text-[#8B96A5] font-normal">Price:</span>
                <span className="col-span-2 text-[#505050] font-normal">Negotiable</span>
              </div>
              <hr className="border-[#DEE2E7]/40 w-full" />
              <div className="grid grid-cols-3 max-w-[450px]">
                <span className="text-[#8B96A5] font-normal">Type:</span>
                <span className="col-span-2 text-[#505050] font-normal">Classic shirts</span>
              </div>
              <hr className="border-[#DEE2E7]/40 w-full" />
              <div className="grid grid-cols-3 max-w-[450px]">
                <span className="text-[#8B96A5] font-normal">Material:</span>
                <span className="col-span-2 text-[#505050] font-normal">Cotton, polyester</span>
              </div>
              <hr className="border-[#DEE2E7]/40 w-full" />
              <div className="grid grid-cols-3 max-w-[450px]">
                <span className="text-[#8B96A5] font-normal">Design:</span>
                <span className="col-span-2 text-[#505050] font-normal">Modern nice</span>
              </div>
              <hr className="border-[#DEE2E7]/40 w-full lg:hidden" />

              {/* Mobile-only item num */}
              <div className="lg:hidden grid grid-cols-3 max-w-[450px]">
                <span className="text-[#8B96A5] font-normal">Item num:</span>
                <span className="col-span-2 text-[#505050] font-normal">23421</span>
              </div>
              <hr className="border-[#DEE2E7]/60 w-full" />

              {/* Customization properties (desktop only) */}
              <div className="hidden lg:flex flex-col gap-2.5">
                <div className="grid grid-cols-3 max-w-[450px]">
                  <span className="text-[#8B96A5] font-normal">Customization:</span>
                  <span className="col-span-2 text-[#505050] font-normal leading-tight">
                    Customized logo and design custom packages
                  </span>
                </div>
                <hr className="border-[#DEE2E7]/40 w-full" />
                <div className="grid grid-cols-3 max-w-[450px]">
                  <span className="text-[#8B96A5] font-normal">Protection:</span>
                  <span className="col-span-2 text-[#505050] font-normal">Refund Policy</span>
                </div>
                <hr className="border-[#DEE2E7]/40 w-full" />
                <div className="grid grid-cols-3 max-w-[450px]">
                  <span className="text-[#8B96A5] font-normal">Warranty:</span>
                  <span className="col-span-2 text-[#505050] font-normal">2 years full warranty</span>
                </div>
              </div>
            </div>

            {/* Mobile description paragraph */}
            <div className="lg:hidden mt-4 text-[14px] leading-relaxed text-[#505050]">
              <p className={readMore ? '' : 'line-clamp-3'}>
                Info about edu item is an ideal companion for anyone engaged in learning. The drone provides precise and easy to control flight. Captures high quality photos and recordings. Features full telemetry values feedback. Perfect for professional study and projects.
              </p>
              <button
                onClick={() => setReadMore(!readMore)}
                className="text-[#0D6EFD] font-semibold mt-1 bg-transparent border-none cursor-pointer"
              >
                {readMore ? 'Read less' : 'Read more'}
              </button>
            </div>
          </div>

          {/* 3. Right Supplier Column (Desktop only) */}
          <div className="hidden lg:block w-[240px] xl:w-[280px] bg-white border border-[#DEE2E7] rounded-lg p-4 select-none shrink-0 self-start shadow-xs text-left">
            <div className="flex items-center gap-3">
              {/* Logo / Initials */}
              <div className="w-12 h-12 bg-[#C3F2FF] text-[#46B7DB] font-bold text-[20px] rounded-md flex items-center justify-center select-none leading-none">
                R
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[#1C1C1C] text-[15px] font-semibold leading-tight">Supplier</span>
                <span className="text-[#505050] text-[13px] font-normal leading-tight mt-0.5">Guanjoi Trading LLC</span>
              </div>
            </div>

            <hr className="border-[#DEE2E7]/80 my-3.5" />

            {/* Metadata Rows */}
            <div className="flex flex-col gap-2.5 text-[14.5px] text-[#8B96A5]">
              <div className="flex items-center gap-3.5">
                {/* Flag (Germany) SVG */}
                <svg className="w-6 h-4 border border-gray-100 object-cover shadow-2xs" viewBox="0 0 5 3">
                  <rect width="5" height="3" y="0" fill="#000" />
                  <rect width="5" height="2" y="1" fill="#D00" />
                  <rect width="5" height="1" y="2" fill="#FFCE00" />
                </svg>
                <span className="text-[#505050]">Germany, Berlin</span>
              </div>
              <div className="flex items-center gap-3.5">
                <svg className="w-5.5 h-5.5 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.748A11.956 11.956 0 0112 2.714z" />
                </svg>
                <span className="text-[#505050]">Verified Seller</span>
              </div>
              <div className="flex items-center gap-3.5">
                <svg className="w-5.5 h-5.5 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a9.003 9.003 0 018.716 2.253M12 3a9.003 9.003 0 00-8.716 2.253M12 3v18m0-18a9.003 9.003 0 017 2v1m-7-2a9.003 9.003 0 00-7 2v1" />
                </svg>
                <span className="text-[#505050]">Worldwide shipping</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-2 mt-4.5">
              <Button
                type="primary"
                onClick={() => { }}
                className="w-full bg-[#0D6EFD] hover:bg-[#0D6EFD]/90 border-none font-semibold h-10 rounded-lg select-none"
              >
                Send inquiry
              </Button>
              <Button
                className="w-full border-[#DEE2E7] hover:border-[#0D6EFD] hover:text-[#0D6EFD] text-[#0D6EFD] font-semibold h-10 rounded-lg select-none bg-white"
              >
                Seller's profile
              </Button>
            </div>

            {/* Save for later link */}
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="w-full flex items-center justify-center gap-2 mt-4 text-[#0D6EFD] hover:underline font-semibold text-[15px] bg-transparent border-none cursor-pointer select-none"
            >
              <svg className="w-5 h-5" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
              <span>{isFavorite ? 'Saved' : 'Save for later'}</span>
            </button>
          </div>
        </div>

        {/* Mobile-only Supplier card wrapper */}
        <div className="lg:hidden w-full bg-white border-y border-[#DEE2E7] mt-4 px-4 py-3 text-left">
          <div className="flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-3">
              {/* Initials avatar */}
              <div className="w-10 h-10 bg-[#C3F2FF] text-[#46B7DB] font-bold text-[18px] rounded-md flex items-center justify-center leading-none">
                R
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[#1C1C1C] text-[14px] font-semibold">Supplier</span>
                <span className="text-[#505050] text-[13px] font-normal leading-none mt-0.5">Guanjoi Trading LLC</span>
              </div>
            </div>
            <svg className="w-5 h-5 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </div>

          <hr className="border-[#DEE2E7]/50 my-2.5" />

          {/* Supplier badges row */}
          <div className="flex flex-row items-center gap-x-5 gap-y-1.5 flex-wrap text-[13px] text-[#8B96A5]">
            <div className="flex items-center gap-1.5">
              <svg className="w-5 h-3 border border-gray-100 object-cover shadow-2xs" viewBox="0 0 5 3">
                <rect width="5" height="3" y="0" fill="#000" />
                <rect width="5" height="2" y="1" fill="#D00" />
                <rect width="5" height="1" y="2" fill="#FFCE00" />
              </svg>
              <span>Germany</span>
            </div>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.748A11.956 11.956 0 0112 2.714z" />
              </svg>
              <span>Verified</span>
            </div>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a9.003 9.003 0 018.716 2.253M12 3a9.003 9.003 0 00-8.716 2.253M12 3v18m0-18a9.003 9.003 0 017 2v1m-7-2a9.003 9.003 0 00-7 2v1" />
              </svg>
              <span>Shipping</span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* DESKTOP DESCRIPTION TABS & SIDEBAR */}
        {/* ========================================================================= */}
        <div className="w-full flex flex-col lg:flex-row gap-7.5 mt-7 select-none items-start">

          {/* Left Tabs Content Area */}
          <div className="flex-1 w-full bg-white border border-[#DEE2E7] rounded-lg p-5 text-left">
            {/* Custom Tab headers */}
            <div className="flex border-b border-[#DEE2E7] select-none gap-6 pb-0 mb-4">
              {[
                { id: 'description', label: 'Description' },
                { id: 'reviews', label: 'Reviews' },
                { id: 'shipping', label: 'Shipping' },
                { id: 'about', label: 'About seller' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 font-semibold text-[15px] cursor-pointer transition-colors relative bg-transparent border-none ${activeTab === tab.id
                      ? 'text-[#0D6EFD]'
                      : 'text-[#8B96A5] hover:text-[#505050]'
                    }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0D6EFD]" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content panel */}
            <div className="w-full text-left">
              {activeTab === 'description' && (
                <div className="flex flex-col gap-5 text-[#505050] text-[15px] leading-relaxed">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </p>

                  {/* Specifications Table (Figma matches) */}
                  <div className="w-full max-w-[540px] border border-[#E2E8F0] rounded-md overflow-hidden bg-white mt-2 select-none">
                    <div className="grid grid-cols-2 border-b border-[#E2E8F0] h-9">
                      <div className="bg-[#EFF2F4] text-[#505050] font-normal flex items-center px-4.5 border-r border-[#E2E8F0] text-[14px]">Model</div>
                      <div className="flex items-center px-4.5 text-[14px]">#8786867</div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-[#E2E8F0] h-9">
                      <div className="bg-[#EFF2F4] text-[#505050] font-normal flex items-center px-4.5 border-r border-[#E2E8F0] text-[14px]">Style</div>
                      <div className="flex items-center px-4.5 text-[14px]">Classic style</div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-[#E2E8F0] h-9">
                      <div className="bg-[#EFF2F4] text-[#505050] font-normal flex items-center px-4.5 border-r border-[#E2E8F0] text-[14px]">Certificate</div>
                      <div className="flex items-center px-4.5 text-[14px]">ISO-898921212</div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-[#E2E8F0] h-9">
                      <div className="bg-[#EFF2F4] text-[#505050] font-normal flex items-center px-4.5 border-r border-[#E2E8F0] text-[14px]">Size</div>
                      <div className="flex items-center px-4.5 text-[14px]">34mm x 450mm x 19mm</div>
                    </div>
                    <div className="grid grid-cols-2 h-9">
                      <div className="bg-[#EFF2F4] text-[#505050] font-normal flex items-center px-4.5 border-r border-[#E2E8F0] text-[14px]">Memory</div>
                      <div className="flex items-center px-4.5 text-[14px]">360GB RAM</div>
                    </div>
                  </div>

                  {/* Bullet list checklist */}
                  <div className="flex flex-col gap-2 mt-2.5 text-[15px] text-[#505050]">
                    {[
                      'Some great feature name here',
                      'Lorem ipsum dolor sit amet, consectetur',
                      'Duis aute irure dolor in reprehenderit',
                      'Some great feature name here',
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2.5">
                        <svg className="w-5 h-5 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="text-[#505050] text-[15px]">
                  <p className="font-semibold text-[#1C1C1C]">Customer Reviews (32)</p>
                  <div className="flex items-center gap-3.5 mt-3 select-none">
                    <div className="flex flex-col bg-[#F7FAFC] p-4 rounded-lg items-center border border-[#DEE2E7]/60 w-32">
                      <span className="text-[28px] font-bold text-[#1C1C1C]">4.5</span>
                      <Rate disabled defaultValue={4.5} allowHalf className="text-[#FF9017] text-[13px] mt-1" />
                      <span className="text-[12px] text-[#8B96A5] mt-1">out of 5 stars</span>
                    </div>
                    <div className="flex-1 flex flex-col gap-1.5 max-w-[320px]">
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] w-12 text-right">5 stars</span>
                        <div className="flex-1 h-2 bg-[#EFF2F4] rounded-md overflow-hidden"><div className="h-full bg-[#FF9017] w-[75%]" /></div>
                        <span className="text-[12px] w-6">75%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] w-12 text-right">4 stars</span>
                        <div className="flex-1 h-2 bg-[#EFF2F4] rounded-md overflow-hidden"><div className="h-full bg-[#FF9017] w-[15%]" /></div>
                        <span className="text-[12px] w-6">15%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] w-12 text-right">3 stars</span>
                        <div className="flex-1 h-2 bg-[#EFF2F4] rounded-md overflow-hidden"><div className="h-full bg-[#FF9017] w-[5%]" /></div>
                        <span className="text-[12px] w-6">5%</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'shipping' && (
                <div className="text-[#505050] text-[15px] leading-relaxed flex flex-col gap-3">
                  <p className="font-semibold text-[#1C1C1C]">Shipping Details</p>
                  <p>Standard delivery takes approximately 10 to 15 business days for ocean shipping, and 3 to 5 business days for air express delivery.</p>
                  <p>Shipping rates depend on quantity bracket, weight, and regional custom rules. All packages are double-reinforced and include tracking codes.</p>
                </div>
              )}

              {activeTab === 'about' && (
                <div className="text-[#505050] text-[15px] leading-relaxed flex flex-col gap-3">
                  <p className="font-semibold text-[#1C1C1C]">About Guanjoi Trading LLC</p>
                  <p>Guanjoi Trading LLC is an established global wholesaling enterprise specialized in consumer textile accessories, sports equipment, and custom printing packaging.</p>
                  <p>Operating for over 8 years with certifications, Guanjoi works with international ocean logistics to supply high-demand products at low minimum order quantities.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right suggestions list column (Desktop only) */}
          <div className="hidden lg:block w-[240px] xl:w-[280px] bg-white border border-[#DEE2E7] rounded-lg p-4 select-none shrink-0 self-start shadow-xs text-left">
            <h3 className="text-[#1C1C1C] text-[16px] font-bold mb-4">You may like</h3>
            <div className="flex flex-col gap-4">
              {sidebarSuggestions.map((item) => (
                <div key={item.id} className="flex flex-row gap-3 cursor-pointer select-none group" onClick={() => navigate(`/product/${item.id}`)}>
                  <div className="w-18 h-18 bg-[#FAFAFA] border border-[#DEE2E7]/40 rounded-md p-1 flex items-center justify-center shrink-0">
                    <img src={item.image} alt={item.title} className="max-h-[95%] max-w-[95%] object-contain" />
                  </div>
                  <div className="flex flex-col justify-center text-left flex-1 min-w-0">
                    <span className="text-[#1C1C1C] text-[14.5px] font-normal leading-snug line-clamp-2 group-hover:text-[#0D6EFD] transition-colors">
                      {item.title}
                    </span>
                    <span className="text-[#8B96A5] text-[13px] font-normal mt-1.5 leading-none">
                      ${item.priceMin.toFixed(2)} - ${item.priceMax.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RELATED PRODUCTS SECTION (Horizontal scroll on mobile, grid on desktop) */}
        {/* ========================================================================= */}
        <div className="w-full bg-white border border-[#DEE2E7] rounded-lg p-5 mt-7 select-none text-left">
          <h2 className="text-[#1C1C1C] text-[18px] lg:text-[20px] font-bold mb-4.5 leading-none">
            Related products
          </h2>

          {/* Desktop Grid Layout */}
          <div className="hidden md:grid grid-cols-3 lg:grid-cols-6 gap-4 w-full">
            {relatedProducts.map((item) => (
              <div
                key={item.id}
                className="flex flex-col cursor-pointer select-none p-2 border border-transparent hover:border-[#DEE2E7] hover:shadow-xs rounded-lg transition-all"
                onClick={() => {
                  setActiveImgIndex(0)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                <div className="aspect-square bg-[#F7FAFC] border border-[#DEE2E7]/40 rounded-lg p-2.5 flex items-center justify-center mb-3">
                  <img src={item.image} alt={item.title} className="max-h-[95%] max-w-[95%] object-contain" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[#505050] text-[14px] font-medium leading-snug line-clamp-2 h-10 overflow-hidden">
                    {item.title}
                  </span>
                  <span className="text-[#8B96A5] text-[13px] font-normal mt-1.5 leading-none">
                    ${item.priceMin.toFixed(2)} - ${item.priceMax.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Horizontal scroll layout */}
          <div className="md:hidden flex flex-row overflow-x-auto gap-3.5 select-none scrollbar-none pb-2">
            {relatedProducts.map((item) => (
              <div
                key={item.id}
                className="flex flex-col shrink-0 w-32 cursor-pointer select-none"
                onClick={() => {
                  setActiveImgIndex(0)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                <div className="w-32 h-32 bg-[#F7FAFC] border border-[#DEE2E7]/40 rounded-lg p-2.5 flex items-center justify-center mb-2.5">
                  <img src={item.image} alt={item.title} className="max-h-[95%] max-w-[95%] object-contain" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[#505050] text-[13px] font-medium leading-snug line-clamp-2 h-9 overflow-hidden">
                    {item.title}
                  </span>
                  <span className="text-[#8B96A5] text-[12px] font-normal mt-1 leading-none">
                    ${item.priceMin.toFixed(2)} - ${item.priceMax.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile-only "Similar products" vertical divider block */}
        <div className="lg:hidden w-full text-left mt-8 pb-10">
          <h2 className="text-[#1C1C1C] text-[18px] font-bold px-4 mb-4 leading-none">
            Similar products
          </h2>
          <div className="grid grid-cols-2 gap-3 px-4">
            {similarProducts.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setActiveImgIndex(0)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="border border-[#E3E8EE] rounded-lg p-3 flex flex-col justify-between hover:shadow-xs text-left bg-white cursor-pointer select-none"
              >
                <div className="h-28 flex items-center justify-center mb-2 bg-[#FAFAFA] rounded-md p-1.5">
                  <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[#1C1C1C] text-[14.5px] font-semibold">${item.price.toFixed(2)}</span>
                  <span className="text-[#8B96A5] text-[12px] font-normal leading-tight mt-1 line-clamp-2 h-8 overflow-hidden">
                    {item.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* DESKTOP BANNER (lg and above only) */}
        {/* ========================================================================= */}
        <div className="hidden lg:flex w-full bg-[#0D6EFD] rounded-lg p-6 justify-between items-center text-left my-8 select-none relative overflow-hidden">
          {/* Left texts */}
          <div className="flex flex-col text-white z-10">
            <h3 className="text-[23px] font-bold leading-none">Super discount on more than 100 USD</h3>
            <span className="text-white/80 text-[15px] font-normal mt-2 leading-none">
              Have you ever finally just write dummy info
            </span>
          </div>

          {/* Right CTA button */}
          <button className="bg-[#FF9017] hover:bg-[#FF9017]/95 text-white font-semibold px-6 py-2.5 rounded-lg border-none cursor-pointer z-10 transition-colors shadow-sm select-none">
            Shop now
          </button>

          {/* Decorative background shape */}
          <div className="absolute right-0 top-0 bottom-0 w-[40%] bg-[#005ADE] transform -skew-x-12 origin-top-right scale-y-125 pointer-events-none" />
        </div>

      </div>

    </div>
  )
}

export default ProductDetailPage
