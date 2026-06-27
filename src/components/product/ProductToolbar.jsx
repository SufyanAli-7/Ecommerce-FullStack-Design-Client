import React from 'react'
import { Select, Checkbox } from 'antd'

const ProductToolbar = ({
  itemCount = 12911,
  viewMode = 'grid',
  onViewModeChange,
  sortBy = 'Featured',
  onSortByChange,
  verifiedOnly = false,
  onVerifiedOnlyChange,
  onOpenMobileFilters,
  activeFiltersCount = 3,
  selectedCategory = 'All',
}) => {
  const categoryLabel = selectedCategory === 'All' ? 'All Products' : selectedCategory;

  return (
    <div className="w-full bg-white select-none font-sans">
      
      {/* ========================================================================= */}
      {/* DESKTOP TOOLBAR (lg and above) */}
      {/* ========================================================================= */}
      <div className="hidden lg:flex flex-row items-center justify-between border border-[#DEE2E7] rounded-lg p-3 w-full bg-white">
        
        {/* Left Side: Items Count */}
        <div className="text-left">
          <span className="text-[#1C1C1C] text-[16px] font-normal">
            {itemCount.toLocaleString()} items in <strong className="font-semibold capitalize">{categoryLabel}</strong>
          </span>
        </div>

        {/* Right Side: Filters, Sort, View Toggle */}
        <div className="flex flex-row items-center gap-4.5">
          {/* Verified Only */}
          <Checkbox
            checked={verifiedOnly}
            onChange={(e) => onVerifiedOnlyChange && onVerifiedOnlyChange(e.target.checked)}
            className="text-[15px] text-[#1C1C1C] font-normal"
          >
            Verified only
          </Checkbox>

          {/* Sort By Select */}
          <Select
            value={sortBy}
            onChange={(value) => onSortByChange && onSortByChange(value)}
            options={[
              { value: 'Featured', label: 'Featured' },
              { value: 'Newest', label: 'Newest' },
              { value: 'PriceLowHigh', label: 'Price: Low to High' },
              { value: 'PriceHighLow', label: 'Price: High to Low' },
            ]}
            className="w-40 font-sans text-[15px]"
          />

          {/* Grid/List View Toggles */}
          <div className="flex items-center">
            {/* Grid View Toggle */}
            <button
              onClick={() => onViewModeChange && onViewModeChange('grid')}
              className={`p-2 border border-[#DEE2E7] rounded-l-lg hover:bg-neutral-50 cursor-pointer flex items-center justify-center h-9.5 w-9.5 transition-colors duration-150 ${
                viewMode === 'grid' ? 'bg-[#EFF2F4] text-[#1C1C1C]' : 'bg-white text-[#8B96A5]'
              }`}
              title="Grid View"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>

            {/* List View Toggle */}
            <button
              onClick={() => onViewModeChange && onViewModeChange('list')}
              className={`p-2 border-y border-r border-[#DEE2E7] rounded-r-lg hover:bg-neutral-50 cursor-pointer flex items-center justify-center h-9.5 w-9.5 transition-colors duration-150 ${
                viewMode === 'list' ? 'bg-[#EFF2F4] text-[#1C1C1C]' : 'bg-white text-[#8B96A5]'
              }`}
              title="List View"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* MOBILE TOOLBAR (below lg) */}
      {/* ========================================================================= */}
      <div className="flex lg:hidden flex-row items-center justify-between border-y border-[#DEE2E7] py-2 px-4 w-full bg-white select-none gap-2">
        {/* Sort Select */}
        <Select
          variant="borderless"
          value={sortBy}
          onChange={(value) => onSortByChange && onSortByChange(value)}
          options={[
            { value: 'Featured', label: 'Sort: Featured' },
            { value: 'Newest', label: 'Sort: Newest' },
            { value: 'PriceLowHigh', label: 'Sort: Price' },
          ]}
          className="font-semibold text-[#1C1C1C] text-[14px] flex-1 text-left select-sort-mobile"
          popupClassName="font-sans"
        />

        {/* Filter Trigger Button */}
        <button
          onClick={onOpenMobileFilters}
          className="flex items-center gap-1.5 px-3 py-1.5 border border-[#DEE2E7] rounded-md bg-white hover:bg-neutral-50 text-[14px] font-semibold text-[#1C1C1C] cursor-pointer transition-colors"
        >
          <span>Filter ({activeFiltersCount})</span>
          <svg className="w-4 h-4 text-[#8B96A5]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
          </svg>
        </button>

        {/* Grid/List toggles */}
        <div className="flex items-center">
          <button
            onClick={() => onViewModeChange && onViewModeChange('grid')}
            className={`p-1.5 border border-[#DEE2E7] rounded-l-md flex items-center justify-center h-8.5 w-8.5 transition-colors ${
              viewMode === 'grid' ? 'bg-[#EFF2F4] text-[#1C1C1C]' : 'bg-white text-[#8B96A5]'
            }`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
          <button
            onClick={() => onViewModeChange && onViewModeChange('list')}
            className={`p-1.5 border-y border-r border-[#DEE2E7] rounded-r-md flex items-center justify-center h-8.5 w-8.5 transition-colors ${
              viewMode === 'list' ? 'bg-[#EFF2F4] text-[#1C1C1C]' : 'bg-white text-[#8B96A5]'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

    </div>
  )
}

export default ProductToolbar
