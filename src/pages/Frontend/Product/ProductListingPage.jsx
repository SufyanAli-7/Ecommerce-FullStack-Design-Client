import React, { useState, useMemo } from 'react'
import { Drawer, Breadcrumb, Button } from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import FiltersSidebar from '@/components/product/FiltersSidebar'
import ProductToolbar from '@/components/product/ProductToolbar'
import ProductGrid from '@/components/product/ProductGrid'
import ProductList from '@/components/product/ProductList'

// Import assets
import product1 from '@/assets/Product1.png'
import product2 from '@/assets/Product2.png'
import product3 from '@/assets/Product3.png'
import product4 from '@/assets/Product4.png'
import product5 from '@/assets/Product5.png'
import softChairs from '@/assets/Soft chairs.png'
import kitchenMixer from '@/assets/Kitchen mixer.png'
import dragonTree from '@/assets/Dragon Tree.png'

const initialProducts = [
  {
    id: 1,
    title: 'Canon Camera EOS 2000, Black 10x zoom',
    price: 998.00,
    oldPrice: 1128.00,
    rating: 5,
    ratingValue: '7.5',
    ordersCount: 154,
    brand: 'Apple',
    condition: 'Brand new',
    image: product3,
    verified: true,
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    id: 2,
    title: 'GoPro HERO6 4K Action Camera - Black',
    price: 99.50,
    oldPrice: 112.80,
    rating: 4,
    ratingValue: '7.5',
    ordersCount: 154,
    brand: 'Samsung',
    condition: 'Brand new',
    image: product3,
    verified: true,
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.',
  },
  {
    id: 3,
    title: 'GoPro HERO6 4K Action Camera - Black',
    price: 99.50,
    oldPrice: 112.80,
    rating: 4,
    ratingValue: '7.5',
    ordersCount: 154,
    brand: 'Samsung',
    condition: 'Brand new',
    image: product3,
    verified: false,
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.',
  },
  {
    id: 4,
    title: 'GoPro HERO6 4K Action Camera - Black',
    price: 99.50,
    oldPrice: 112.80,
    rating: 4,
    ratingValue: '7.5',
    ordersCount: 154,
    brand: 'Samsung',
    condition: 'Brand new',
    image: product3,
    verified: true,
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.',
  },
  {
    id: 5,
    title: 'GoPro HERO6 4K Action Camera - Black',
    price: 99.50,
    oldPrice: 112.80,
    rating: 4,
    ratingValue: '7.5',
    ordersCount: 154,
    brand: 'Samsung',
    condition: 'Brand new',
    image: product3,
    verified: false,
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.',
  },
  {
    id: 6,
    title: 'GoPro HERO6 4K Action Camera - Black',
    price: 99.50,
    oldPrice: 112.80,
    rating: 4,
    ratingValue: '7.5',
    ordersCount: 154,
    brand: 'Samsung',
    condition: 'Brand new',
    image: product3,
    verified: true,
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.',
  },
  {
    id: 7,
    title: 'Premium Business Travel Laptop 16GB',
    price: 540.00,
    oldPrice: 620.00,
    rating: 4,
    ratingValue: '5.9',
    ordersCount: 88,
    brand: 'Lenovo',
    condition: 'Refurbished',
    image: product2,
    verified: true,
    description: 'Sleek design with ultimate multitasking speed. Fast SSD storage and amazing display features.',
  },
  {
    id: 8,
    title: 'Smartwatch Series 5 Sports Active',
    price: 19.99,
    oldPrice: 29.99,
    rating: 4,
    ratingValue: '7.5',
    ordersCount: 154,
    brand: 'Poco',
    condition: 'Brand new',
    image: product1,
    verified: false,
    description: 'Keep track of your health, workouts, and notifications in style with real-time heart rate monitoring.',
  },
  {
    id: 9,
    title: 'Wireless Active Noise Cancelling Headphones',
    price: 10.30,
    oldPrice: 15.00,
    rating: 3,
    ratingValue: '3.8',
    ordersCount: 220,
    brand: 'Huawei',
    condition: 'Old items',
    image: product4,
    verified: false,
    description: 'Premium bass sound with active noise cancelling. Long battery life and comfortable ear cups for all-day wear.',
  },
  {
    id: 10,
    title: 'Sleek Dual SIM Smartphone 5G LTE',
    price: 190.00,
    oldPrice: 240.00,
    rating: 5,
    ratingValue: '9.2',
    ordersCount: 310,
    brand: 'Samsung',
    condition: 'Brand new',
    image: product5,
    verified: true,
    description: 'Capture amazing high-definition photos and experience hyper-fast 5G speeds. Vibrant OLED display panel.',
  },
  {
    id: 11,
    title: 'Sleek Metal Kitchen Stand Mixer',
    price: 89.00,
    oldPrice: 110.00,
    rating: 5,
    ratingValue: '7.5',
    ordersCount: 154,
    brand: 'Huawei',
    condition: 'Brand new',
    image: kitchenMixer,
    verified: true,
    description: 'Tilt-head stand mixer with 5-quart stainless steel bowl. Multi-speed control, perfect for baking and dough kneading.',
  },
  {
    id: 12,
    title: 'Indoor Decorative Green Dragon Tree',
    price: 10.00,
    oldPrice: 14.00,
    rating: 4,
    ratingValue: '7.5',
    ordersCount: 154,
    brand: 'Apple',
    condition: 'Brand new',
    image: dragonTree,
    verified: false,
    description: 'Easy-to-care-for indoor potted plant. Cleans air, and adds a beautiful touch of green to your home decor.',
  },
]

const ProductListingPage = () => {
  const navigate = useNavigate()
  const [viewMode, setViewMode] = useState('list')
  const [selectedBrands, setSelectedBrands] = useState(['Samsung', 'Apple', 'Poco'])
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [appliedMinPrice, setAppliedMinPrice] = useState('')
  const [appliedMaxPrice, setAppliedMaxPrice] = useState('')
  const [selectedCondition, setSelectedCondition] = useState('Any')
  const [selectedRatings, setSelectedRatings] = useState([4, 3])
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [sortBy, setSortBy] = useState('Featured')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  // Handle brand checkbox toggle
  const handleBrandChange = (brand, checked) => {
    if (checked) {
      setSelectedBrands([...selectedBrands, brand])
    } else {
      setSelectedBrands(selectedBrands.filter((b) => b !== brand))
    }
  }

  // Handle rating checkbox toggle
  const handleRatingChange = (rating, checked) => {
    if (checked) {
      setSelectedRatings([...selectedRatings, rating])
    } else {
      setSelectedRatings(selectedRatings.filter((r) => r !== rating))
    }
  }

  // Apply price range filter
  const handleApplyPrice = (min, max) => {
    setAppliedMinPrice(min)
    setAppliedMaxPrice(max)
  }

  // Clear all filters
  const handleClearAll = () => {
    setSelectedBrands([])
    setMinPrice('')
    setMaxPrice('')
    setAppliedMinPrice('')
    setAppliedMaxPrice('')
    setSelectedCondition('Any')
    setSelectedRatings([])
    setVerifiedOnly(false)
  }

  // Filtered and Sorted products list
  const filteredProducts = useMemo(() => {
    let result = [...initialProducts]

    // Brand filter
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand))
    }

    // Price filters
    if (appliedMinPrice !== '') {
      result = result.filter((p) => p.price >= parseFloat(appliedMinPrice))
    }
    if (appliedMaxPrice !== '') {
      result = result.filter((p) => p.price <= parseFloat(appliedMaxPrice))
    }

    // Condition filter
    if (selectedCondition !== 'Any') {
      result = result.filter((p) => p.condition === selectedCondition)
    }

    // Ratings filter
    if (selectedRatings.length > 0) {
      result = result.filter((p) => selectedRatings.includes(p.rating))
    }

    // Verified only filter
    if (verifiedOnly) {
      result = result.filter((p) => p.verified)
    }

    // Sort logic
    if (sortBy === 'Newest') {
      result.sort((a, b) => b.id - a.id)
    } else if (sortBy === 'PriceLowHigh') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'PriceHighLow') {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }, [selectedBrands, appliedMinPrice, appliedMaxPrice, selectedCondition, selectedRatings, verifiedOnly, sortBy])

  // Collect active filters tags representation
  const activeTags = useMemo(() => {
    const tags = []
    selectedBrands.forEach((b) => tags.push({ type: 'brand', label: b, value: b }))
    if (appliedMinPrice !== '') tags.push({ type: 'minPrice', label: `Min: $${appliedMinPrice}`, value: 'min' })
    if (appliedMaxPrice !== '') tags.push({ type: 'maxPrice', label: `Max: $${appliedMaxPrice}`, value: 'max' })
    if (selectedCondition !== 'Any') tags.push({ type: 'condition', label: selectedCondition, value: selectedCondition })
    selectedRatings.forEach((r) => tags.push({ type: 'rating', label: `${r} stars`, value: r }))
    return tags
  }, [selectedBrands, appliedMinPrice, appliedMaxPrice, selectedCondition, selectedRatings])

  // Remove tag callback
  const handleRemoveTag = (tag) => {
    if (tag.type === 'brand') {
      setSelectedBrands(selectedBrands.filter((b) => b !== tag.value))
    } else if (tag.type === 'minPrice') {
      setMinPrice('')
      setAppliedMinPrice('')
    } else if (tag.type === 'maxPrice') {
      setMaxPrice('')
      setAppliedMaxPrice('')
    } else if (tag.type === 'condition') {
      setSelectedCondition('Any')
    } else if (tag.type === 'rating') {
      setSelectedRatings(selectedRatings.filter((r) => r !== tag.value))
    }
  }

  return (
    <div className="w-full bg-[#F7FAFC] font-sans flex flex-col min-h-screen">
      
      {/* ========================================================================= */}
      {/* MOBILE-ONLY HEADER (hidden on desktop) */}
      {/* ========================================================================= */}
      <div className="lg:hidden w-full bg-white flex flex-col border-b border-[#DEE2E7]">
        {/* Top Navbar Row */}
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="text-[#1C1C1C] hover:text-[#0D6EFD] cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </button>
            <h1 className="text-[18px] font-bold text-[#1C1C1C] leading-none">
              Mobile accessory
            </h1>
          </div>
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

        {/* Search Bar Input Row */}
        <div className="px-4 pb-3">
          <div className="relative flex items-center">
            <svg className="w-5 h-5 text-[#8B96A5] absolute left-3" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-[#F7FAFC] border border-[#DEE2E7] rounded-lg pl-10 pr-4 py-2 font-sans text-[15px] focus:outline-none focus:border-[#0D6EFD]"
            />
          </div>
        </div>

        {/* Horizontal Category Scroll Pills */}
        <div className="flex flex-row overflow-x-auto gap-2.5 px-4 py-2 bg-white select-none scrollbar-none border-t border-[#DEE2E7]/60">
          {['Tablets', 'Phones', 'Ipads', 'Ipod', 'Laptops', 'Watches'].map((pill, i) => (
            <span
              key={pill}
              className={`px-4 py-1.5 rounded-lg text-[14px] font-semibold flex items-center justify-center shrink-0 border cursor-pointer ${
                i === 0
                  ? 'text-[#0D6EFD] bg-[#E5F2FF] border-[#0D6EFD]/20'
                  : 'text-[#505050] bg-[#EFF2F4] border-transparent'
              }`}
            >
              {pill}
            </span>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* DESKTOP BREADCRUMB & CONTENT WRAPPER */}
      {/* ========================================================================= */}
      <div className="max-w-360 mx-auto px-4 md:px-8 xl:px-32.5 w-full flex-1 flex flex-col">
        
        {/* Desktop Breadcrumbs */}
        <div className="hidden lg:block py-4">
          <Breadcrumb
            items={[
              { title: <Link to="/">Home</Link> },
              { title: <span className="text-[#8B96A5]">Clothings</span> },
              { title: <span className="text-[#8B96A5]">Men's wear</span> },
              { title: <span className="text-[#8B96A5]">Summer clothing</span> },
            ]}
            className="font-sans text-[14px]"
          />
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-7.5 py-4 lg:py-0 lg:pb-12 items-start w-full">
          
          {/* Left Sidebar Filter Column (Desktop only) */}
          <div className="hidden lg:block w-[240px] xl:w-[260px] shrink-0 bg-transparent">
            <FiltersSidebar
              selectedBrands={selectedBrands}
              onBrandChange={handleBrandChange}
              minPrice={minPrice}
              maxPrice={maxPrice}
              onPriceChange={(min, max) => {
                setMinPrice(min)
                setMaxPrice(max)
              }}
              onApplyPrice={handleApplyPrice}
              selectedCondition={selectedCondition}
              onConditionChange={setSelectedCondition}
              selectedRatings={selectedRatings}
              onRatingChange={handleRatingChange}
            />
          </div>

          {/* Right Product Listings Column */}
          <div className="flex-1 w-full flex flex-col justify-start">
            
            {/* Toolbar rendering */}
            <ProductToolbar
              itemCount={filteredProducts.length}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              verifiedOnly={verifiedOnly}
              onVerifiedOnlyChange={setVerifiedOnly}
              onOpenMobileFilters={() => setMobileFiltersOpen(true)}
              activeFiltersCount={activeTags.length}
            />

            {/* Active Filters Tags Strip */}
            {activeTags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mt-3 select-none text-left">
                {activeTags.map((tag, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-2 px-2.5 py-1.5 bg-white border border-[#DEE2E7] rounded-md text-[14px] text-[#505050] font-normal"
                  >
                    <span>{tag.label}</span>
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="text-[#8B96A5] hover:text-[#1C1C1C] cursor-pointer flex items-center justify-center shrink-0"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                ))}
                <button
                  onClick={handleClearAll}
                  className="text-[#0D6EFD] font-medium hover:underline text-[14px] ml-1.5 cursor-pointer bg-transparent border-none"
                >
                  Clear all filter
                </button>
              </div>
            )}

            {/* Conditional Render Products View Grid or List */}
            <div className="mt-4 w-full">
              {filteredProducts.length === 0 ? (
                <div className="bg-white border border-[#E3E8EE] rounded-lg p-12 text-center text-[#8B96A5]">
                  <svg className="w-16 h-16 mx-auto opacity-40 mb-3" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-[16px] font-semibold text-[#1C1C1C]">No items match your filters.</p>
                  <Button type="link" onClick={handleClearAll} className="mt-2 text-[#0D6EFD]">
                    Reset filters
                  </Button>
                </div>
              ) : viewMode === 'grid' ? (
                <ProductGrid products={filteredProducts} />
              ) : (
                <ProductList products={filteredProducts} />
              )}
            </div>

          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* MOBILE YOU MAY ALSO LIKE SECTION */}
      {/* ========================================================================= */}
      <div className="lg:hidden px-4 mt-8 pb-10 border-t border-[#DEE2E7] pt-6 bg-white w-full">
        <h2 className="text-[#1C1C1C] text-[18px] font-bold text-left mb-4 leading-none">
          You may also like
        </h2>
        <div className="grid grid-cols-2 gap-3 w-full">
          {/* Card 1 */}
          <div className="border border-[#E3E8EE] rounded-lg p-3 flex flex-col justify-between hover:shadow-sm text-left select-none bg-white">
            <div className="h-28 flex items-center justify-center mb-2">
              <img src={softChairs} alt="Backpack" className="max-h-full max-w-full object-contain" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[#1C1C1C] text-[14px] font-semibold">$10.30</span>
              <span className="text-[#8B96A5] text-[12px] font-normal leading-tight mt-1 line-clamp-2 h-8 overflow-hidden">
                Solid Backpack blue jeans large size
              </span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="border border-[#E3E8EE] rounded-lg p-3 flex flex-col justify-between hover:shadow-sm text-left select-none bg-white">
            <div className="h-28 flex items-center justify-center mb-2">
              <img src={product1} alt="T-shirt" className="max-h-full max-w-full object-contain" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[#1C1C1C] text-[14px] font-semibold">$10.30</span>
              <span className="text-[#8B96A5] text-[12px] font-normal leading-tight mt-1 line-clamp-2 h-8 overflow-hidden">
                T-shirts with multiple colors, for men
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE DRAWER FILTERS (lg:hidden) */}
      {/* ========================================================================= */}
      <Drawer
        title={<span className="font-bold text-[#1C1C1C]">Filters</span>}
        placement="right"
        onClose={() => setMobileFiltersOpen(false)}
        open={mobileFiltersOpen}
        width={300}
        styles={{ body: { padding: '8px 16px' } }}
        footer={
          <div className="flex gap-3 justify-end py-2">
            <Button onClick={handleClearAll}>Reset</Button>
            <Button type="primary" onClick={() => setMobileFiltersOpen(false)} className="bg-[#0D6EFD] border-none">
              Apply Filters
            </Button>
          </div>
        }
      >
        <FiltersSidebar
          selectedBrands={selectedBrands}
          onBrandChange={handleBrandChange}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onPriceChange={(min, max) => {
            setMinPrice(min)
            setMaxPrice(max)
          }}
          onApplyPrice={handleApplyPrice}
          selectedCondition={selectedCondition}
          onConditionChange={setSelectedCondition}
          selectedRatings={selectedRatings}
          onRatingChange={handleRatingChange}
        />
      </Drawer>

    </div>
  )
}

export default ProductListingPage
