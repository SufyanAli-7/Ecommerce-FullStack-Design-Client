import React, { useState, useMemo, useEffect } from 'react'
import { Drawer, Breadcrumb, Button } from 'antd'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import axios from 'axios'
import FiltersSidebar from '@/components/product/FiltersSidebar'
import ProductToolbar from '@/components/product/ProductToolbar'
import ProductGrid from '@/components/product/ProductGrid'
import ProductList from '@/components/product/ProductList'

// Import assets
import product1 from '@/assets/Product1.png'
import softChairs from '@/assets/Soft chairs.png'

const ProductListingPage = () => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get('search') || ''
  const searchCategory = searchParams.get('category') || ''

  const [products, setProducts] = useState([])
  const [viewMode, setViewMode] = useState('list')
  const [selectedBrands, setSelectedBrands] = useState([])
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [appliedMinPrice, setAppliedMinPrice] = useState('')
  const [appliedMaxPrice, setAppliedMaxPrice] = useState('')
  const [selectedCondition, setSelectedCondition] = useState('Any')
  const [selectedRatings, setSelectedRatings] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedFeatures, setSelectedFeatures] = useState([])
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [sortBy, setSortBy] = useState('Featured')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 12
  const [cartCount, setCartCount] = useState(0)

  const [searchVal, setSearchVal] = useState(searchQuery)

  useEffect(() => {
    setSearchVal(searchQuery)
  }, [searchQuery])

  const handleMobileSearch = (e) => {
    e.preventDefault()
    const newParams = new URLSearchParams(searchParams)
    if (searchVal) {
      newParams.set('search', searchVal)
    } else {
      newParams.delete('search')
    }
    setSearchParams(newParams)
  }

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

  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory, selectedBrands, appliedMinPrice, appliedMaxPrice, selectedCondition, selectedRatings, selectedFeatures, verifiedOnly, sortBy])

  useEffect(() => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL || ""
    axios.get(`${backendUrl}/api/products`)
      .then(res => {
        if (res.data.success) {
          setProducts(res.data.products)
        }
      })
      .catch(err => {
        console.error("Error fetching listing products:", err)
      })
  }, [])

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

  // Handle feature checkbox toggle
  const handleFeatureChange = (feature, checked) => {
    if (checked) {
      setSelectedFeatures([...selectedFeatures, feature])
    } else {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== feature))
    }
  }

  // Apply price range filter
  const handleApplyPrice = (min, max) => {
    setAppliedMinPrice(min)
    setAppliedMaxPrice(max)
  }

  // Clear all filters
  const handleClearAll = () => {
    setSelectedCategory('All')
    setSelectedBrands([])
    setMinPrice('')
    setMaxPrice('')
    setAppliedMinPrice('')
    setAppliedMaxPrice('')
    setSelectedCondition('Any')
    setSelectedRatings([])
    setSelectedFeatures([])
    setVerifiedOnly(false)
  }

  // Filtered and Sorted products list
  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Search query filter (from URL parameter)
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter((p) => 
        (p.title && p.title.toLowerCase().includes(q)) || 
        (p.description && p.description.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q))
      )
    }

    // Search category filter (from URL parameter)
    if (searchCategory && searchCategory !== 'all') {
      const cat = searchCategory.toLowerCase()
      result = result.filter((p) => {
        if (cat === 'clothes') {
          return p.category && ['clothes', 'fashion'].some(c => p.category.toLowerCase().includes(c.toLowerCase()))
        }
        if (cat === 'electronics') {
          return p.category && ['electronics', 'appliances', 'gadgets'].some(c => p.category.toLowerCase().includes(c.toLowerCase()))
        }
        if (cat === 'home') {
          return p.category && ['home', 'outdoor', 'furniture', 'kitchen'].some(c => p.category.toLowerCase().includes(c.toLowerCase()))
        }
        if (cat === 'sports') {
          return p.category && ['sports', 'outdoors', 'fitness'].some(c => p.category.toLowerCase().includes(c.toLowerCase()))
        }
        return p.category && p.category.toLowerCase().includes(cat)
      })
    }

    // Category filter
    if (selectedCategory && selectedCategory !== 'All') {
      result = result.filter((p) => {
        if (selectedCategory === 'Clothes') {
          return p.category && ['Clothes', 'Fashion'].some(c => p.category.toLowerCase().includes(c.toLowerCase()))
        }
        return p.category && p.category.toLowerCase().includes(selectedCategory.toLowerCase())
      })
    }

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

    // Features filter
    if (selectedFeatures.length > 0) {
      result = result.filter((p) => {
        const titleAndDesc = `${p.title} ${p.description}`.toLowerCase()
        return selectedFeatures.every((feature) => {
          if (feature === 'Metallic') {
            return ['metal', 'metallic', 'steel', 'iron', 'gold', 'silver', 'brass'].some(kw => titleAndDesc.includes(kw))
          }
          if (feature === 'Plastic cover') {
            return ['plastic', 'cover', 'upholstery', 'fabric', 'leather', 'cotton', 'polyester', 'upholstered'].some(kw => titleAndDesc.includes(kw))
          }
          if (feature === '8GB Ram') {
            return ['8gb', '16gb', 'ram', 'gb', 'processor', 'core', 'i7'].some(kw => titleAndDesc.includes(kw))
          }
          if (feature === 'Super power') {
            return ['power', 'battery', 'charge', 'fast', 'mah', 'electric', 'motor', 'watts'].some(kw => titleAndDesc.includes(kw))
          }
          if (feature === 'Large Memory') {
            return ['memory', 'ssd', '512gb', 'storage', 'gb', 'slots'].some(kw => titleAndDesc.includes(kw))
          }
          if (feature === 'Touchscreen') {
            return ['touch', 'screen', 'touchscreen', 'display'].some(kw => titleAndDesc.includes(kw))
          }
          if (feature === 'Waterproof') {
            return ['waterproof', 'water', 'resistant', 'ip68'].some(kw => titleAndDesc.includes(kw))
          }
          if (feature === 'Wireless') {
            return ['wireless', 'bluetooth', 'wifi', 'nfc', 'built-in wi-fi'].some(kw => titleAndDesc.includes(kw))
          }
          return false
        })
      })
    }

    // Verified only filter
    if (verifiedOnly) {
      result = result.filter((p) => p.verified)
    }

    // Sort logic
    if (sortBy === 'Newest') {
      result.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    } else if (sortBy === 'PriceLowHigh') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'PriceHighLow') {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }, [products, selectedCategory, selectedBrands, appliedMinPrice, appliedMaxPrice, selectedCondition, selectedRatings, selectedFeatures, verifiedOnly, sortBy, searchQuery, searchCategory])

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize
    return filteredProducts.slice(startIndex, startIndex + pageSize)
  }, [filteredProducts, currentPage])

  // Collect active filters tags representation
  const activeTags = useMemo(() => {
    const tags = []
    if (searchQuery) {
      tags.push({ type: 'search', label: `Search: "${searchQuery}"`, value: 'search' })
    }
    if (searchCategory && searchCategory !== 'all') {
      tags.push({ type: 'searchCategory', label: `Category: ${searchCategory}`, value: 'searchCategory' })
    }
    if (selectedCategory && selectedCategory !== 'All') {
      tags.push({ type: 'category', label: `Category: ${selectedCategory}`, value: selectedCategory })
    }
    selectedBrands.forEach((b) => tags.push({ type: 'brand', label: b, value: b }))
    if (appliedMinPrice !== '') tags.push({ type: 'minPrice', label: `Min: $${appliedMinPrice}`, value: 'min' })
    if (appliedMaxPrice !== '') tags.push({ type: 'maxPrice', label: `Max: $${appliedMaxPrice}`, value: 'max' })
    if (selectedCondition !== 'Any') tags.push({ type: 'condition', label: selectedCondition, value: selectedCondition })
    selectedRatings.forEach((r) => tags.push({ type: 'rating', label: `${r} stars`, value: r }))
    selectedFeatures.forEach((f) => tags.push({ type: 'feature', label: f, value: f }))
    return tags
  }, [selectedCategory, selectedBrands, appliedMinPrice, appliedMaxPrice, selectedCondition, selectedRatings, selectedFeatures, searchQuery, searchCategory])

  // Remove tag callback
  const handleRemoveTag = (tag) => {
    if (tag.type === 'search') {
      const newParams = new URLSearchParams(searchParams)
      newParams.delete('search')
      setSearchParams(newParams)
    } else if (tag.type === 'searchCategory') {
      const newParams = new URLSearchParams(searchParams)
      newParams.delete('category')
      setSearchParams(newParams)
    } else if (tag.type === 'category') {
      setSelectedCategory('All')
    } else if (tag.type === 'brand') {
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
    } else if (tag.type === 'feature') {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== tag.value))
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
            <h1 className="text-[18px] font-bold text-[#1C1C1C] leading-none capitalize">
              {selectedCategory === 'All' ? 'All Products' : selectedCategory}
            </h1>
          </div>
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

        {/* Search Bar Input Row */}
        <form onSubmit={handleMobileSearch} className="px-4 pb-3 w-full">
          <div className="relative flex items-center">
            <svg className="w-5 h-5 text-[#8B96A5] absolute left-3" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full bg-[#F7FAFC] border border-[#DEE2E7] rounded-lg pl-10 pr-4 py-2 font-sans text-[15px] focus:outline-none focus:border-[#0D6EFD]"
            />
          </div>
        </form>

        {/* Horizontal Category Scroll Pills */}
        <div className="flex flex-row overflow-x-auto gap-2.5 px-4 py-2 bg-white select-none scrollbar-none border-t border-[#DEE2E7]/60">
          {['All', 'Electronics', 'Clothes', 'Furniture', 'Sports', 'Kitchen', 'Accessories', 'Bags'].map((pill) => (
            <span
              key={pill}
              onClick={() => setSelectedCategory(pill)}
              className={`px-4 py-1.5 rounded-lg text-[14px] font-semibold flex items-center justify-center shrink-0 border cursor-pointer ${
                selectedCategory === pill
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
              { 
                title: (
                  <span 
                    onClick={() => setSelectedCategory('All')} 
                    className="cursor-pointer hover:text-[#0D6EFD] transition-colors"
                  >
                    Products
                  </span>
                ) 
              },
              selectedCategory && selectedCategory !== 'All' && {
                title: <span className="text-[#8B96A5] capitalize">{selectedCategory}</span>
              }
            ].filter(Boolean)}
            className="font-sans text-[14px]"
          />
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-7.5 py-4 lg:py-0 lg:pb-12 items-start w-full">
          
          {/* Left Sidebar Filter Column (Desktop only) */}
          <div className="hidden lg:block w-60 xl:w-65 shrink-0 bg-transparent">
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
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedFeatures={selectedFeatures}
              onFeatureChange={handleFeatureChange}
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
              selectedCategory={selectedCategory}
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
                <ProductGrid 
                  products={paginatedProducts} 
                  currentPage={currentPage}
                  total={filteredProducts.length}
                  onPageChange={setCurrentPage}
                />
              ) : (
                <ProductList 
                  products={paginatedProducts} 
                  currentPage={currentPage}
                  total={filteredProducts.length}
                  onPageChange={setCurrentPage}
                />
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
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedFeatures={selectedFeatures}
          onFeatureChange={handleFeatureChange}
        />
      </Drawer>

    </div>
  )
}

export default ProductListingPage
