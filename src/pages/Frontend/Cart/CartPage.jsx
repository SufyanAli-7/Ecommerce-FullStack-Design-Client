import React, { useState, useMemo } from 'react'
import { Select, Button, message, Alert } from 'antd'
import { useNavigate } from 'react-router-dom'

// Import assets
import cloth1 from '@/assets/1.jpg'
import cloth4 from '@/assets/4.jpg'

import product1 from '@/assets/Product1.png'
import product2 from '@/assets/Product2.png'
import product3 from '@/assets/Product3.png'
import softChairs from '@/assets/Soft chairs.png'
import tableLamp from '@/assets/Table Lamp.png'

const CartPage = () => {
  const navigate = useNavigate()

  // Initial cart items list matching Figma mockup
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      title: 'T-shirts with multiple colors, for men and lady',
      size: 'medium',
      color: 'blue',
      material: 'Plastic', // Matches "Material: Plastic" in desktop screenshot
      seller: 'Artel Market',
      price: 78.99,
      qty: 9,
      image: cloth1,
    },
    {
      id: 2,
      title: 'Solid Backpack blue jeans large size',
      size: 'medium',
      color: 'blue',
      material: 'Plastic',
      seller: 'Best factory LLC',
      price: 39.00,
      qty: 3,
      image: softChairs,
    },
    {
      id: 3,
      title: 'Water boiler black for kitchen, 1200 Watt',
      size: 'medium',
      color: 'blue',
      material: 'Plastic',
      seller: 'Artel Market',
      price: 170.50,
      qty: 1,
      image: tableLamp, // Uses Table Lamp asset to match desktop mockup visual, titled boiler for mobile
    },
  ])

  // Initial saved for later list
  const [savedItems, setSavedItems] = useState([
    {
      id: 101,
      title: 'GoPro HERO6 4K Action Camera - Black',
      price: 99.50,
      image: product3,
      description: 'GoPro HERO6 4K Action Camera - Black',
    },
    {
      id: 102,
      title: 'Regular Fit Resort Shirt Blue Classic',
      price: 99.50,
      image: cloth4,
      description: 'GoPro HERO6 4K Action Camera - Black',
    },
    {
      id: 103,
      title: 'Apple Watch Series Space Gray Smart',
      price: 99.50,
      image: product1,
      description: 'GoPro HERO6 4K Action Camera - Black',
    },
    {
      id: 104,
      title: 'Premium Multitask Travel Laptop 16GB',
      price: 99.50,
      image: product2,
      description: 'GoPro HERO6 4K Action Camera - Black',
    },
  ])

  const [couponInput, setCouponInput] = useState('')
  const [discountPercent, setDiscountPercent] = useState(0)
  const [checkoutComplete, setCheckoutComplete] = useState(false)

  // Quantity handlers
  const handleQtyChange = (id, newQty) => {
    setCartItems(
      cartItems.map((item) => (item.id === id ? { ...item, qty: newQty } : item))
    )
  }

  // Increment/decrement for mobile
  const handleMobileQtyIncrement = (id) => {
    setCartItems(
      cartItems.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
    )
  }

  const handleMobileQtyDecrement = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
      )
    )
  }

  // Remove single item
  const handleRemoveItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
    message.success('Item removed from cart')
  }

  // Remove all
  const handleClearCart = () => {
    setCartItems([])
    message.success('All items removed from cart')
  }

  // Save for later
  const handleSaveForLater = (item) => {
    setCartItems(cartItems.filter((i) => i.id !== item.id))
    setSavedItems([
      ...savedItems,
      {
        id: item.id + 100, // new ID
        title: item.title,
        price: item.price,
        image: item.image,
        description: item.title,
      },
    ])
    message.success('Item saved for later')
  }

  // Move back to cart
  const handleMoveToCart = (item) => {
    setSavedItems(savedItems.filter((i) => i.id !== item.id))
    setCartItems([
      ...cartItems,
      {
        id: item.id - 100,
        title: item.title,
        size: 'medium',
        color: 'blue',
        material: 'Plastic',
        seller: 'Artel Market',
        price: item.price,
        qty: 1,
        image: item.image,
      },
    ])
    message.success('Item moved to cart')
  }

  // Coupon code logic
  const handleApplyCoupon = () => {
    if (couponInput.toUpperCase() === 'SAVE10') {
      setDiscountPercent(10)
      message.success('10% Coupon Applied!')
    } else {
      message.error('Invalid coupon code. Try SAVE10')
    }
  }

  // Summary math
  const totals = useMemo(() => {
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
    const discount = (subtotal * discountPercent) / 100
    const shipping = subtotal > 0 ? 10.00 : 0.00
    const tax = subtotal > 0 ? 14.00 : 0.00 // Fixed tax matching mockup or calculated
    const grandTotal = subtotal - discount + shipping + tax
    return {
      subtotal,
      discount,
      shipping,
      tax,
      grandTotal,
    }
  }, [cartItems, discountPercent])

  // Checkout
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      message.error('Your cart is empty')
      return
    }
    setCheckoutComplete(true)
    setCartItems([])
  }

  return (
    <div className="w-full bg-[#F7FAFC] font-sans flex flex-col min-h-screen">
      
      {/* ========================================================================= */}
      {/* MOBILE-ONLY HEADER */}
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
        <span className="text-[17px] font-bold text-[#1C1C1C] flex-1 text-center pr-6 leading-none">
          Shopping cart
        </span>
      </div>

      <div className="max-w-360 mx-auto px-4 md:px-8 xl:px-32.5 w-full flex-1 flex flex-col pt-4 pb-12">
        
        {/* Checkout Success Alert */}
        {checkoutComplete && (
          <div className="mb-4">
            <Alert
              message="Checkout Successful!"
              description="Thank you for your order. We have received your request and will ship shortly."
              type="success"
              showIcon
              closable
              onClose={() => setCheckoutComplete(false)}
            />
          </div>
        )}

        {/* ========================================================================= */}
        {/* DESKTOP HEADER TITLE (hidden on mobile) */}
        {/* ========================================================================= */}
        <h1 className="hidden lg:block text-[#1C1C1C] text-[24px] font-bold text-left mb-6 leading-none">
          My cart ({cartItems.length})
        </h1>

        {/* Main layout columns */}
        <div className="flex flex-col lg:flex-row gap-5 items-start w-full">
          
          {/* LEFT COLUMN: Cart items */}
          <div className="flex-1 w-full flex flex-col gap-4">
            
            {cartItems.length === 0 ? (
              <div className="w-full bg-white border border-[#DEE2E7] rounded-lg p-12 text-center text-[#8B96A5]">
                <svg className="w-16 h-16 mx-auto opacity-35 mb-3" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
                <p className="text-[16px] font-semibold text-[#1C1C1C]">Your cart is empty.</p>
                <Button type="primary" onClick={() => navigate('/products')} className="mt-4 bg-[#0D6EFD] border-none font-semibold">
                  Back to shop
                </Button>
              </div>
            ) : (
              <div className="w-full bg-white lg:border border-[#DEE2E7] rounded-lg p-0 lg:p-5 flex flex-col select-none divide-y divide-[#EFF2F4]">
                
                {/* Cart items loops */}
                {cartItems.map((item) => (
                  <div key={item._id || item.id} className="py-4 lg:py-5 flex flex-col lg:flex-row justify-between text-left gap-4 first:pt-0 last:pb-0">
                    
                    {/* Item photo and specs */}
                    <div className="flex flex-row gap-4 items-start flex-1 min-w-0 px-4 lg:px-0">
                      {/* Photo wrapper */}
                      <div className="w-18 h-18 lg:w-22 lg:h-22 bg-[#FAFAFA] border border-[#DEE2E7]/40 rounded-lg p-1.5 flex items-center justify-center shrink-0">
                        <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
                      </div>
                      
                      {/* Title & text specifications */}
                      <div className="flex flex-col text-left min-w-0">
                        <h3 className="text-[#1C1C1C] text-[14.5px] lg:text-[16px] font-semibold leading-snug line-clamp-2 hover:text-[#0D6EFD] cursor-pointer" onClick={() => navigate(`/product/${item._id || item.id}`)}>
                          {item.title}
                        </h3>
                        <div className="flex flex-col lg:flex-row flex-wrap lg:items-center gap-x-2 gap-y-0.5 text-[13px] lg:text-[14px] text-[#8B96A5] mt-1">
                          <span>Size: {item.size}</span>
                          <span className="hidden lg:inline">•</span>
                          <span>Color: {item.color}</span>
                          <span className="hidden lg:inline">•</span>
                          <span>Material: {item.material}</span>
                        </div>
                        <span className="text-[#8B96A5] text-[13px] lg:text-[14px] mt-0.5 leading-none">
                          Seller: {item.seller}
                        </span>

                        {/* Action buttons (Desktop only) */}
                        <div className="hidden lg:flex items-center gap-3.5 mt-3 select-none">
                          <Button
                            style={{ color: 'red', textDecoration: 'none'}}
                            onClick={() => handleRemoveItem(item.id)}
                            className="text-[#FF9017] hover:text-[#D00] text-[13.5px] font-semibold hover:underline bg-transparent border-none cursor-pointer"
                          >
                            Remove
                          </Button>
                          <Button
                            style={{color: '#0D6EFD', textDecoration: 'none'}}
                            onClick={() => handleSaveForLater(item)}
                            className="text-[#0D6EFD] hover:underline text-[13.5px] font-semibold bg-transparent border-none cursor-pointer"
                          >
                            Save for later
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Price and quantity actions */}
                    <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-between px-4 lg:px-0 shrink-0 gap-2.5">
                      
                      {/* Desktop Qty Dropdown (hidden on mobile) */}
                      <div className="hidden lg:block">
                        <Select
                          value={item.qty}
                          onChange={(val) => handleQtyChange(item.id, val)}
                          options={[...Array(10).keys()].map((n) => ({ value: n + 1, label: `Qty: ${n + 1}` }))}
                          className="w-24 font-sans text-[14.5px]"
                        />
                      </div>

                      {/* Mobile Qty Counter (- Qty +) */}
                      <div className="lg:hidden flex items-center border border-[#DEE2E7] rounded-md h-8.5 bg-white select-none">
                        <button
                          onClick={() => handleMobileQtyDecrement(item.id)}
                          className="w-8.5 h-full flex items-center justify-center text-[#8B96A5] hover:text-[#1C1C1C] border-r border-[#DEE2E7] font-semibold text-[16px] bg-transparent cursor-pointer"
                        >
                          —
                        </button>
                        <span className="px-4 text-[14.5px] font-semibold text-[#1C1C1C] min-w-9 text-center">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => handleMobileQtyIncrement(item.id)}
                          className="w-8.5 h-full flex items-center justify-center text-[#8B96A5] hover:text-[#1C1C1C] border-l border-[#DEE2E7] font-semibold text-[16px] bg-transparent cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      {/* Single Price */}
                      <div className="text-right">
                        <span className="text-[#1C1C1C] text-[16px] lg:text-[18px] font-bold">
                          ${(item.price * item.qty).toFixed(2)}
                        </span>
                      </div>

                      {/* Mobile action three dots */}
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="lg:hidden text-[#8B96A5] hover:text-[#FF9017] p-1.5 cursor-pointer bg-transparent border-none"
                      >
                        <svg className="w-5.5 h-5.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
                        </svg>
                      </button>

                    </div>

                  </div>
                ))}

                {/* Back to shop & Remove all buttons row (Desktop only) */}
                <div className="hidden lg:flex items-center justify-between pt-5 select-none border-t border-[#DEE2E7]/80">
                  <Button
                    type="primary"
                    onClick={() => navigate('/products')}
                    className="bg-[#0D6EFD] hover:bg-[#0D6EFD]/90 border-none font-semibold h-10 px-5 flex items-center gap-2 rounded-lg"
                  >
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                    </svg>
                    <span>Back to shop</span>
                  </Button>
                  <Button
                    onClick={handleClearCart}
                    className="border-[#DEE2E7] hover:border-[#FF9017] hover:text-[#FF9017] text-[#0D6EFD] font-semibold h-10 px-5 rounded-lg bg-white"
                  >
                    Remove all
                  </Button>
                </div>

              </div>
            )}

            {/* Desktop Trust footer widgets */}
            {cartItems.length > 0 && (
              <div className="hidden lg:flex flex-row items-center gap-7.5 select-none mt-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E5F2FF] flex items-center justify-center text-[#8B96A5] shrink-0">
                    <svg className="w-5.5 h-5.5 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                    </svg>
                  </div>
                  <div className="flex flex-col text-left leading-tight">
                    <span className="text-[#1C1C1C] text-[14.5px] font-semibold">Secure payment</span>
                    <span className="text-[#8B96A5] text-[13px] font-normal mt-0.5">Have you ever finally just</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E5F2FF] flex items-center justify-center text-[#8B96A5] shrink-0">
                    <svg className="w-5.5 h-5.5 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a.75.75 0 01-1.074-.765 7.99 7.99 0 001.257-3.241C3.04 15.525 2.1 13.87 2.1 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                    </svg>
                  </div>
                  <div className="flex flex-col text-left leading-tight">
                    <span className="text-[#1C1C1C] text-[14.5px] font-semibold">Customer support</span>
                    <span className="text-[#8B96A5] text-[13px] font-normal mt-0.5">Have you ever finally just</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E5F2FF] flex items-center justify-center text-[#8B96A5] shrink-0">
                    <svg className="w-5.5 h-5.5 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125a1.125 1.125 0 001.125-1.125V9.75M3.82 14.25h16.36m-16.36 0a2.233 2.233 0 011.083-1.885L8.5 10.5h11.25l1.597 1.865a2.233 2.233 0 01.373 1.885" />
                    </svg>
                  </div>
                  <div className="flex flex-col text-left leading-tight">
                    <span className="text-[#1C1C1C] text-[14.5px] font-semibold">Free delivery</span>
                    <span className="text-[#8B96A5] text-[13px] font-normal mt-0.5">Have you ever finally just</span>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* RIGHT COLUMN: Coupon & checkout calculation card */}
          {cartItems.length > 0 && (
            <div className="w-full lg:w-70 xl:w-[320px] flex flex-col gap-4 select-none shrink-0">
              
              {/* Coupon card (Desktop only) */}
              <div className="hidden lg:block bg-white border border-[#DEE2E7] rounded-lg p-4 text-left">
                <span className="text-[#505050] text-[14.5px] font-normal">Have a coupon?</span>
                <div className="flex mt-2 select-none border border-[#DEE2E7] rounded-lg overflow-hidden h-10">
                  <input
                    type="text"
                    placeholder="Add coupon"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 bg-white px-3 font-sans text-[14.5px] focus:outline-none"
                  />
                  <Button
                    style={{ borderTopLeftRadius : 0 , borderBottomLeftRadius : 0}}
                    size='large'
                    onClick={handleApplyCoupon}
                    className="bg-white border-l border-[#DEE2E7] border-y-0 border-r-0 text-[#0D6EFD] font-bold h-full px-4 rounded-none hover:bg-neutral-50"
                  >
                    Apply
                  </Button>
                </div>
              </div>

              {/* Summary Calculations card */}
              <div className="w-full bg-white lg:border border-[#DEE2E7] rounded-lg p-4 lg:p-5 text-left flex flex-col shadow-xs">
                
                {/* Math breakdown */}
                <div className="flex flex-col gap-3.5 text-[15px] lg:text-[15.5px] text-[#505050]">
                  <div className="flex justify-between">
                    <span className="text-[#8B96A5] lg:text-[#505050]">Items ({cartItems.reduce((acc, item) => acc + item.qty, 0)}):</span>
                    <span className="font-medium text-[#1C1C1C]">${totals.subtotal.toFixed(2)}</span>
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex justify-between">
                      <span className="text-[#8B96A5] lg:text-[#505050]">Discount:</span>
                      <span className="text-red-500 font-medium">-${totals.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#8B96A5] lg:text-[#505050]">Shipping:</span>
                    <span className="font-medium text-[#1C1C1C]">${totals.shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8B96A5] lg:text-[#505050]">Tax:</span>
                    <span className="text-green-500 font-medium">+${totals.tax.toFixed(2)}</span>
                  </div>
                </div>

                <hr className="border-[#DEE2E7] my-4" />

                {/* Total */}
                <div className="flex justify-between items-baseline mb-4">
                  <span className="text-[#1C1C1C] text-[16px] lg:text-[17px] font-bold">Total:</span>
                  <span className="text-[#1C1C1C] text-[20px] lg:text-[22px] font-bold">
                    ${totals.grandTotal.toFixed(2)}
                  </span>
                </div>

                {/* Checkout button */}
                <Button
                  size='large'
                  type="primary"
                  onClick={handleCheckout}
                  className="w-full bg-[#00B517] hover:bg-[#00B517]/95 border-none font-semibold text-[15.5px] h-11 lg:h-12 rounded-lg leading-none"
                >
                  Checkout ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)
                </Button>

                {/* Credit card cards badges (Desktop only) */}
                <div className="hidden lg:flex flex-row justify-center gap-2 mt-4 select-none">
                  {/* Mastercard */}
                  <svg className="w-10 h-6 border border-[#DEE2E7]/80 rounded-md p-1" viewBox="0 0 24 15">
                    <circle cx="9" cy="7.5" r="6" fill="#EB001B" opacity="0.9" />
                    <circle cx="15" cy="7.5" r="6" fill="#F79E1B" opacity="0.9" />
                  </svg>
                  {/* Visa */}
                  <svg className="w-10 h-6 border border-[#DEE2E7]/80 rounded-md p-1" viewBox="0 0 24 15">
                    <rect width="24" height="15" fill="#1A1F71" rx="2" />
                    <text x="12" y="10.5" fill="#FFF" fontSize="6.5" fontWeight="bold" textAnchor="middle">VISA</text>
                  </svg>
                  {/* Paypal */}
                  <svg className="w-10 h-6 border border-[#DEE2E7]/80 rounded-md p-1" viewBox="0 0 24 15">
                    <rect width="24" height="15" fill="#003087" rx="2" />
                    <text x="12" y="10.5" fill="#FFF" fontSize="6.5" fontWeight="bold" textAnchor="middle">PayPal</text>
                  </svg>
                </div>

              </div>

            </div>
          )}

        </div>

        {/* ========================================================================= */}
        {/* SAVED FOR LATER SECTION */}
        {/* ========================================================================= */}
        <div className="w-full select-none text-left mt-8">
          
          {/* Section title */}
          <h2 className="text-[#1C1C1C] text-[18px] lg:text-[20px] font-bold px-4 lg:px-0 mb-4.5 leading-none">
            Saved for later
          </h2>

          {/* Desktop View Cards Grid (lg and above) */}
          <div className="hidden lg:grid grid-cols-4 gap-5 w-full bg-white border border-[#DEE2E7] rounded-lg p-5">
            {savedItems.map((item) => (
              <div key={item.id} className="flex flex-col justify-between hover:shadow-xs select-none">
                {/* Photo container */}
                <div className="h-40 lg:h-44 w-full bg-[#FAFAFA] border border-[#DEE2E7]/40 rounded-lg p-2.5 flex items-center justify-center mb-3">
                  <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
                </div>
                {/* Details */}
                <div className="flex flex-col text-left">
                  <span className="text-[#1C1C1C] text-[16px] font-bold">${item.price.toFixed(2)}</span>
                  <span className="text-[#8B96A5] text-[14px] font-normal leading-snug line-clamp-2 h-10 overflow-hidden mt-1.5">
                    {item.title}
                  </span>
                  
                  {/* Move to cart action */}
                  <Button
                    onClick={() => handleMoveToCart(item)}
                    className="mt-3.5 w-fit border-[#DEE2E7] hover:border-[#0D6EFD] hover:text-[#0D6EFD] text-[#0D6EFD] font-semibold h-9 rounded-lg flex items-center gap-1.5 px-4 bg-white"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                    </svg>
                    <span>Move to cart</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile View Cards list (below lg) */}
          <div className="lg:hidden flex flex-col gap-3 px-4 w-full">
            {savedItems.map((item) => (
              <div key={item.id} className="bg-white border border-[#DEE2E7] rounded-lg p-3 flex flex-row gap-4 items-center justify-between text-left select-none shadow-2xs">
                {/* Photo container */}
                <div className="w-20 h-20 bg-[#FAFAFA] border border-[#DEE2E7]/40 rounded-lg p-1.5 flex items-center justify-center shrink-0">
                  <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
                </div>
                {/* Detail info */}
                <div className="flex-1 flex flex-col justify-center min-w-0">
                  <h4 className="text-[#1C1C1C] text-[14px] font-semibold line-clamp-1 leading-snug">
                    Regular Fit Resort Shirt
                  </h4>
                  <span className="text-[#1C1C1C] text-[14.5px] font-bold mt-0.5">
                    ${item.price.toFixed(2)}
                  </span>
                  
                  {/* Actions buttons */}
                  <div className="flex items-center gap-3 mt-2.5 select-none">
                    <Button
                      onClick={() => handleMoveToCart(item)}
                      className="border-[#DEE2E7] hover:border-[#0D6EFD] text-[#0D6EFD] text-[12.5px] font-semibold h-7.5 px-3 rounded-md bg-white"
                    >
                      Move to cart
                    </Button>
                    <button
                      onClick={() => setSavedItems(savedItems.filter((i) => i.id !== item.id))}
                      className="text-[#FF9017] hover:text-[#D00] text-[12.5px] font-semibold hover:underline bg-transparent border-none cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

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

export default CartPage
