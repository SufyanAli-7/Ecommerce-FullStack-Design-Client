import React, { useState, useEffect, useMemo } from 'react'
import { Breadcrumb, Rate, Button, message } from 'antd'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const ProductDetailPage = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [allProducts, setAllProducts] = useState([])
  const [activeImgIndex, setActiveImgIndex] = useState(0)
  const [activeTab, setActiveTab] = useState('description')
  const [isFavorite, setIsFavorite] = useState(false)
  const [readMore, setReadMore] = useState(false)
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const updateCount = () => {
      try {
        const items = JSON.parse(localStorage.getItem('cartItems') || '[]')
        const count = items.reduce((acc, item) => acc + (item.qty || 1), 0)
        setCartCount(count)
      } catch {
        setCartCount(0)
      }
    }
    updateCount()
    window.addEventListener('storage', updateCount)
    window.addEventListener('cart-updated', updateCount)
    return () => {
      window.removeEventListener('storage', updateCount)
      window.removeEventListener('cart-updated', updateCount)
    }
  }, [])

  // Scroll to top on route change
  useEffect(() => {
    setActiveImgIndex(0)
    window.scrollTo(0, 0)
  }, [id])

  useEffect(() => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL || ""
    setLoading(true)
    axios.get(`${backendUrl}/api/products/${id}`)
      .then(res => {
        if (res.data.success) {
          setProduct(res.data.product)
        }
      })
      .catch(err => {
        console.error("Error fetching product by ID:", err)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id])

  useEffect(() => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL || ""
    axios.get(`${backendUrl}/api/products`)
      .then(res => {
        if (res.data.success) {
          setAllProducts(res.data.products)
        }
      })
      .catch(err => {
        console.error("Error fetching all products for suggestions:", err)
      })
  }, [])

  const images = useMemo(() => {
    if (!product) return []
    if (Array.isArray(product.image)) return product.image
    if (typeof product.image === 'string') return [product.image]
    return []
  }, [product])

  const relatedProducts = useMemo(() => {
    if (!product || allProducts.length === 0) return []
    let filtered = allProducts.filter(p => p.category === product.category && p._id !== product._id)
    if (filtered.length < 6) {
      const other = allProducts.filter(p => p._id !== product._id)
      const currentIds = new Set(filtered.map(x => x._id))
      const extra = other.filter(x => !currentIds.has(x._id))
      filtered = [...filtered, ...extra]
    }
    return filtered.slice(0, 6)
  }, [product, allProducts])

  const sidebarSuggestions = useMemo(() => {
    if (!product || allProducts.length === 0) return []
    let filtered = allProducts.filter(p => p._id !== product._id)
    return filtered.slice(0, 5)
  }, [product, allProducts])

  const similarProducts = useMemo(() => {
    if (!product || allProducts.length === 0) return []
    let filtered = allProducts.filter(p => p.category === product.category && p._id !== product._id)
    if (filtered.length < 6) {
      const other = allProducts.filter(p => p._id !== product._id)
      const currentIds = new Set(filtered.map(x => x._id))
      const extra = other.filter(x => !currentIds.has(x._id))
      filtered = [...filtered, ...extra]
    }
    return filtered.slice(0, 6)
  }, [product, allProducts])

  const bulletFeatures = useMemo(() => {
    if (!product) return []
    const list = []
    if (product.brand) list.push(`Premium Brand: ${product.brand}`)
    if (product.condition) list.push(`Quality Condition: ${product.condition}`)
    if (product.stock) list.push(`Available Inventory: ${product.stock} items`)
    if (product.verified) list.push(`Verified and Certified Manufacturer`)
    list.push(`Secure checkout and international delivery options`)
    return list
  }, [product])

  // Carousel handlers for mobile view
  const handlePrevImage = () => {
    setActiveImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const handleNextImage = () => {
    setActiveImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const addToCart = () => {
    if (!product) return
    try {
      const currentCart = JSON.parse(localStorage.getItem('cartItems') || '[]')
      const targetId = product._id || product.id
      const existingItemIndex = currentCart.findIndex(item => (item._id || item.id) === targetId)

      if (existingItemIndex > -1) {
        currentCart[existingItemIndex].qty = (currentCart[existingItemIndex].qty || 1) + 1
      } else {
        currentCart.push({
          id: targetId,
          _id: product._id,
          title: product.title,
          price: product.price,
          image: product.image,
          qty: 1,
          size: 'medium',
          color: 'blue',
          material: 'Cotton',
          seller: product.brand || 'Supplier',
        })
      }

      localStorage.setItem('cartItems', JSON.stringify(currentCart))
      window.dispatchEvent(new Event('cart-updated'))
      message.success('Added to cart successfully!')
    } catch (err) {
      console.error(err)
      message.error('Failed to add item to cart')
    }
  }

  if (loading) {
    return (
      <div className="w-full bg-[#F7FAFC] min-h-screen flex items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#0D6EFD] border-t-transparent"></div>
          <span className="text-[#505050] text-[16px] font-semibold">Loading product details...</span>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="w-full bg-[#F7FAFC] min-h-screen flex items-center justify-center font-sans">
        <div className="text-center p-8 bg-white border border-[#DEE2E7] rounded-lg shadow-sm">
          <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h2 className="text-[#1C1C1C] text-[18px] font-bold">Product Not Found</h2>
          <p className="text-[#8B96A5] mt-1 mb-4">The product you are looking for does not exist or has been removed.</p>
          <Button type="primary" onClick={() => navigate('/products')} className="bg-[#0D6EFD] border-none">
            Back to Products
          </Button>
        </div>
      </div>
    )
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
          <Link to="/cart" className="text-[#1C1C1C] hover:text-[#0D6EFD] relative p-0.5">
            <svg className="w-6 h-6 cursor-pointer hover:text-[#0D6EFD]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            {cartCount > 0 && (
              <span 
                className="absolute bg-[#EB001B] text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-white"
                style={{
                  top: '-4px',
                  right: '-4px',
                  width: '18px',
                  height: '18px',
                  fontSize: '9px',
                  lineHeight: '1',
                  zIndex: 10
                }}
              >
                {cartCount}
              </span>
            )}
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
              { title: <Link to="/products">Products</Link> },
              product.category && { title: <span className="capitalize">{product.category}</span> },
              { title: <span className="text-[#8B96A5]">{product.title}</span> },
            ].filter(Boolean)}
            className="font-sans text-[14px]"
          />
        </div>

        {/* ========================================================================= */}
        {/* MAIN PRODUCT AREA (Responsive columns layout) */}
        {/* ========================================================================= */}
        <div className="w-full bg-white border border-[#DEE2E7] lg:rounded-lg p-0 lg:p-6 flex flex-col lg:flex-row gap-6 justify-between select-none">

          {/* 1. Left Gallery Column */}
          <div className="w-full lg:w-95 xl:w-95 flex flex-col shrink-0">
            {/* Main Preview Box */}
            <div className="w-full aspect-square lg:h-95 xl:h-95 bg-[#F7FAFC] lg:border border-[#DEE2E7] lg:rounded-lg flex items-center justify-center p-4 relative select-none">
              <img
                src={images[activeImgIndex]}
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
              {images.map((img, i) => (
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
            <div className="flex items-center gap-1.5 text-[15px] font-semibold" style={{ color: (product.stock > 0) ? '#00B517' : '#FA8C16' }}>
              {(product.stock > 0) ? (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>In stock ({product.stock} items)</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Out of stock</span>
                </>
              )}
            </div>

            {/* Product Title */}
            <h1 className="text-[#1C1C1C] text-[18px] lg:text-[22px] font-bold mt-1.5 leading-snug">
              {product.title}
            </h1>

            {/* Rating and orders metrics summary */}
            <div className="flex items-center gap-x-2.5 gap-y-1.5 flex-wrap mt-2 text-[14px] text-[#8B96A5]">
              <div className="flex items-center gap-1">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((stars) => (
                    <svg
                      key={stars}
                      className={`w-4 h-4 ${stars <= Math.round(product.rating || 4.5) ? 'text-[#FF9017]' : 'text-[#DEE2E7]'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-[#FF9017] font-semibold ml-0.5">{product.rating || 4.5}</span>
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

            {/* Price section */}
            <div className="w-full bg-[#FFF0DF] border-y border-[#FFD5A4]/40 mt-3 p-3 lg:p-4 flex flex-row items-center justify-start gap-6">
              <div className="flex flex-col text-left pr-4">
                <span className="text-[#FF9017] text-[24px] lg:text-[28px] font-bold leading-none">${product.price?.toFixed(2)}</span>
                <span className="text-[#505050] text-[13px] font-normal mt-1.5 leading-none">Price incl. VAT</span>
              </div>
              <div className="border-l border-[#FFD5A4]/60 h-10 pl-6 flex flex-col justify-center text-left">
                <span className="text-[#1C1C1C] text-[15px] font-semibold leading-tight">Fast shipping available</span>
                <span className="text-[#8B96A5] text-[13px] font-normal mt-0.5 leading-none">Delivered within 3-5 days</span>
              </div>
            </div>

            {/* Mobile View Primary Inquiry Action Banner */}
            <div className="flex items-center gap-2.5 lg:hidden mt-4 w-full">
              <Button
                type="primary"
                onClick={addToCart}
                className="flex-1 bg-[#FF9017] hover:bg-[#FF9017]/90 border-none text-[14.5px] font-semibold h-11 rounded-lg select-none"
              >
                Add to Cart
              </Button>
              <Button
                type="default"
                onClick={() => { }}
                className="flex-1 border-[#DEE2E7] hover:border-[#0D6EFD] hover:text-[#0D6EFD] text-[#0D6EFD] font-semibold h-11 rounded-lg bg-white select-none"
              >
                Send inquiry
              </Button>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`w-11 h-11 border border-[#DEE2E7] rounded-lg flex items-center justify-center shrink-0 shadow-xs cursor-pointer ${isFavorite ? 'bg-red-50 text-red-500 border-red-200' : 'bg-white text-[#8B96A5]'
                  }`}
              >
                <svg className="w-6 h-6" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </button>
            </div>

            {/* Specifications list table */}
            <div className="mt-4.5 flex flex-col gap-2.5 text-[15px]">
              <div className="grid grid-cols-3 max-w-112.5">
                <span className="text-[#8B96A5] font-normal">Price:</span>
                <span className="col-span-2 text-[#505050] font-normal">${product.price?.toFixed(2)}</span>
              </div>
              <hr className="border-[#DEE2E7]/40 w-full" />
              <div className="grid grid-cols-3 max-w-112.5">
                <span className="text-[#8B96A5] font-normal">Type:</span>
                <span className="col-span-2 text-[#505050] font-normal capitalize">{product.category || 'General'}</span>
              </div>
              <hr className="border-[#DEE2E7]/40 w-full" />
              <div className="grid grid-cols-3 max-w-112.5">
                <span className="text-[#8B96A5] font-normal">Brand:</span>
                <span className="col-span-2 text-[#505050] font-normal capitalize">{product.brand || 'No brand'}</span>
              </div>
              <hr className="border-[#DEE2E7]/40 w-full" />
              <div className="grid grid-cols-3 max-w-112.5">
                <span className="text-[#8B96A5] font-normal">Condition:</span>
                <span className="col-span-2 text-[#505050] font-normal capitalize">{product.condition || 'Any'}</span>
              </div>
              <hr className="border-[#DEE2E7]/40 w-full lg:hidden" />

              {/* Mobile-only item num */}
              <div className="lg:hidden grid grid-cols-3 max-w-112.5">
                <span className="text-[#8B96A5] font-normal">Stock status:</span>
                <span className="col-span-2 text-[#505050] font-normal">{(product.stock > 0) ? `${product.stock} items` : 'Out of stock'}</span>
              </div>
              <hr className="border-[#DEE2E7]/60 w-full" />

              {/* Customization properties (desktop only) */}
              <div className="hidden lg:flex flex-col gap-2.5">
                <div className="grid grid-cols-3 max-w-112.5">
                  <span className="text-[#8B96A5] font-normal">Verified:</span>
                  <span className="col-span-2 text-[#505050] font-normal leading-tight">
                    {product.verified ? 'Verified Manufacturer' : 'Standard Supplier'}
                  </span>
                </div>
                <hr className="border-[#DEE2E7]/40 w-full" />
                <div className="grid grid-cols-3 max-w-112.5">
                  <span className="text-[#8B96A5] font-normal">Stock availability:</span>
                  <span className="col-span-2 text-[#505050] font-normal">{product.stock || 0} pieces available</span>
                </div>
              </div>
            </div>

            {/* Mobile description paragraph */}
            <div className="lg:hidden mt-4 text-[14px] leading-relaxed text-[#505050]">
              <p className={readMore ? '' : 'line-clamp-3'}>
                {product.description}
              </p>
              {product.description && product.description.length > 150 && (
                <button
                  onClick={() => setReadMore(!readMore)}
                  className="text-[#0D6EFD] font-semibold mt-1 bg-transparent border-none cursor-pointer"
                >
                  {readMore ? 'Read less' : 'Read more'}
                </button>
              )}
            </div>
          </div>

          {/* 3. Right Supplier Column (Desktop only) */}
          <div className="hidden lg:block w-60 xl:w-70 bg-white border border-[#DEE2E7] rounded-lg p-4 select-none shrink-0 self-start shadow-xs text-left">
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
                onClick={addToCart}
                className="w-full bg-[#FF9017] hover:bg-[#FF9017]/90 border-none font-semibold h-10 rounded-lg select-none"
              >
                Add to Cart
              </Button>
              <Button
                type="default"
                onClick={() => { }}
                className="w-full bg-[#0D6EFD] hover:bg-[#0D6EFD]/90 border-none font-semibold h-10 rounded-lg select-none text-white"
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
                    {product.description}
                  </p>

                  {/* Specifications Table (Figma matches) */}
                  <div className="w-full max-w-135 border border-[#E2E8F0] rounded-md overflow-hidden bg-white mt-2 select-none">
                    <div className="grid grid-cols-2 border-b border-[#E2E8F0] h-9">
                      <div className="bg-[#EFF2F4] text-[#505050] font-normal flex items-center px-4.5 border-r border-[#E2E8F0] text-[14px]">Model ID</div>
                      <div className="flex items-center px-4.5 text-[14px] text-xs">#{product._id}</div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-[#E2E8F0] h-9">
                      <div className="bg-[#EFF2F4] text-[#505050] font-normal flex items-center px-4.5 border-r border-[#E2E8F0] text-[14px]">Condition</div>
                      <div className="flex items-center px-4.5 text-[14px] capitalize">{product.condition || 'Any'}</div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-[#E2E8F0] h-9">
                      <div className="bg-[#EFF2F4] text-[#505050] font-normal flex items-center px-4.5 border-r border-[#E2E8F0] text-[14px]">Category</div>
                      <div className="flex items-center px-4.5 text-[14px] capitalize">{product.category || 'General'}</div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-[#E2E8F0] h-9">
                      <div className="bg-[#EFF2F4] text-[#505050] font-normal flex items-center px-4.5 border-r border-[#E2E8F0] text-[14px]">Brand</div>
                      <div className="flex items-center px-4.5 text-[14px] capitalize">{product.brand || 'No brand'}</div>
                    </div>
                    <div className="grid grid-cols-2 h-9">
                      <div className="bg-[#EFF2F4] text-[#505050] font-normal flex items-center px-4.5 border-r border-[#E2E8F0] text-[14px]">Inventory Stock</div>
                      <div className="flex items-center px-4.5 text-[14px]">{product.stock || 0} units available</div>
                    </div>
                  </div>

                  {/* Bullet list checklist */}
                  <div className="flex flex-col gap-2 mt-2.5 text-[15px] text-[#505050]">
                    {bulletFeatures.map((feature, idx) => (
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
                      <span className="text-[28px] font-bold text-[#1C1C1C]">{product.rating || 4.5}</span>
                      <Rate disabled defaultValue={product.rating || 4.5} allowHalf className="text-[#FF9017] text-[13px] mt-1" />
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
                  <p className="font-semibold text-[#1C1C1C]">About Supplier</p>
                  <p>Our verified partner wholesale enterprise specializes in consumer accessories, premium components, and custom packaging solutions.</p>
                  <p>Operating with certified standards, they provide secure international logistics to supply high-demand products at competitive rates.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right suggestions list column (Desktop only) */}
          <div className="hidden lg:block w-60 xl:w-70 bg-white border border-[#DEE2E7] rounded-lg p-4 select-none shrink-0 self-start shadow-xs text-left">
            <h3 className="text-[#1C1C1C] text-[16px] font-bold mb-4">You may like</h3>
            <div className="flex flex-col gap-4">
              {sidebarSuggestions.map((item) => (
                <div key={item._id} className="flex flex-row gap-3 cursor-pointer select-none group" onClick={() => navigate(`/product/${item._id}`)}>
                  <div className="w-18 h-18 bg-[#FAFAFA] border border-[#DEE2E7]/40 rounded-md p-1 flex items-center justify-center shrink-0">
                    <img src={item.image} alt={item.title} className="max-h-[95%] max-w-[95%] object-contain" />
                  </div>
                  <div className="flex flex-col justify-center text-left flex-1 min-w-0">
                    <span className="text-[#1C1C1C] text-[14.5px] font-normal leading-snug line-clamp-2 group-hover:text-[#0D6EFD] transition-colors">
                      {item.title}
                    </span>
                    <span className="text-[#8B96A5] text-[13px] font-normal mt-1.5 leading-none">
                      ${item.price?.toFixed(2)}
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
                key={item._id}
                className="flex flex-col cursor-pointer select-none p-2 border border-transparent hover:border-[#DEE2E7] hover:shadow-xs rounded-lg transition-all"
                onClick={() => {
                  navigate(`/product/${item._id}`)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                <div className="w-full h-32 sm:h-36 lg:h-40 xl:h-44 bg-[#F7FAFC] border border-[#DEE2E7]/40 rounded-lg p-2.5 flex items-center justify-center mb-3 overflow-hidden select-none">
                  <img src={item.image} alt={item.title} className="max-h-[90%] max-w-[90%] object-contain" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[#505050] text-[14px] font-medium leading-snug line-clamp-2 h-10 overflow-hidden">
                    {item.title}
                  </span>
                  <span className="text-[#FF9017] text-[13px] font-semibold mt-1.5 leading-none">
                    ${item.price?.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Horizontal scroll layout */}
          <div className="md:hidden flex flex-row overflow-x-auto gap-3.5 select-none scrollbar-none pb-2">
            {relatedProducts.map((item) => (
              <div
                key={item._id}
                className="flex flex-col shrink-0 w-32 cursor-pointer select-none"
                onClick={() => {
                  navigate(`/product/${item._id}`)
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
                  <span className="text-[#FF9017] text-[12px] font-semibold mt-1 leading-none">
                    ${item.price?.toFixed(2)}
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
                key={item._id}
                onClick={() => {
                  navigate(`/product/${item._id}`)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="border border-[#E3E8EE] rounded-lg p-3 flex flex-col justify-between hover:shadow-xs text-left bg-white cursor-pointer select-none"
              >
                <div className="h-28 flex items-center justify-center mb-2 bg-[#FAFAFA] rounded-md p-1.5">
                  <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[#1C1C1C] text-[14.5px] font-semibold">${item.price?.toFixed(2)}</span>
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
