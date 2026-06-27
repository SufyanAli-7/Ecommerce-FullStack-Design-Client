import React, { useState } from 'react'
import { Collapse, Checkbox, Input, Radio, Button } from 'antd'

const FiltersSidebar = ({
  selectedBrands = [],
  onBrandChange,
  minPrice = '',
  maxPrice = '',
  onPriceChange,
  onApplyPrice,
  selectedCondition = 'Any',
  onConditionChange,
  selectedRatings = [],
  onRatingChange,
  selectedCategory = 'All',
  onCategoryChange,
  selectedFeatures = [],
  onFeatureChange,
}) => {
  const [showAllCategories, setShowAllCategories] = useState(false)
  const [showAllBrands, setShowAllBrands] = useState(false)
  const [showAllFeatures, setShowAllFeatures] = useState(false)

  const handleApplyPrice = () => {
    if (onApplyPrice) {
      onApplyPrice(minPrice, maxPrice)
    }
  }

  const categoriesList = ['All', 'Electronics', 'Clothes', 'Furniture', 'Sports', 'Kitchen', 'Accessories', 'Bags', 'Home Decor', 'Home']
  const displayedCategories = showAllCategories ? categoriesList : categoriesList.slice(0, 5)

  const brandsList = ['Samsung', 'Apple', 'Huawei', 'Poco', 'Lenovo', 'Xiaomi', 'IKEA', 'Bosch']
  const displayedBrands = showAllBrands ? brandsList : brandsList.slice(0, 5)

  const featuresList = ['Metallic', 'Plastic cover', '8GB Ram', 'Super power', 'Large Memory', 'Touchscreen', 'Waterproof', 'Wireless']
  const displayedFeatures = showAllFeatures ? featuresList : featuresList.slice(0, 5)

  // Define panels for Collapse
  const collapseItems = [
    {
      key: '1',
      label: <span className="font-semibold text-[#1C1C1C] text-[16px]">Category</span>,
      className: '!border-t !border-b !border-solid !border-[#DEE2E7] !rounded-t-none',
      children: (
        <div className="flex flex-col gap-2.5 text-[15px] text-[#505050] text-left">
          {displayedCategories.map((cat) => (
            <span
              key={cat}
              onClick={() => onCategoryChange && onCategoryChange(cat)}
              className={`cursor-pointer hover:text-[#0D6EFD] transition-colors ${
                selectedCategory === cat ? 'text-[#0D6EFD] font-semibold' : ''
              }`}
            >
              {cat}
            </span>
          ))}
          <span 
            onClick={() => setShowAllCategories(!showAllCategories)}
            className="text-[#0D6EFD] font-medium cursor-pointer hover:underline mt-1 text-left text-[15px] select-none"
          >
            {showAllCategories ? 'See less' : 'See all'}
          </span>
        </div>
      ),
    },
    {
      key: '2',
      label: <span className="font-semibold text-[#1C1C1C] text-[16px]">Brands</span>,
      className: '!border-b !border-solid !border-[#DEE2E7]',
      children: (
        <div className="flex flex-col gap-2.5">
          {displayedBrands.map((brand) => (
            <Checkbox
              key={brand}
              checked={selectedBrands.includes(brand)}
              onChange={(e) => onBrandChange && onBrandChange(brand, e.target.checked)}
              className="text-[15px] text-[#1C1C1C] font-normal"
            >
              {brand}
            </Checkbox>
          ))}
          <span 
            onClick={() => setShowAllBrands(!showAllBrands)}
            className="text-[#0D6EFD] font-medium cursor-pointer hover:underline mt-1 text-left text-[15px] select-none"
          >
            {showAllBrands ? 'See less' : 'See all'}
          </span>
        </div>
      ),
    },
    {
      key: '3',
      label: <span className="font-semibold text-[#1C1C1C] text-[16px]">Features</span>,
      className: '!border-b !border-solid !border-[#DEE2E7]',
      children: (
        <div className="flex flex-col gap-2.5">
          {displayedFeatures.map((feat) => (
            <Checkbox
              key={feat}
              checked={selectedFeatures.includes(feat)}
              onChange={(e) => onFeatureChange && onFeatureChange(feat, e.target.checked)}
              className="text-[15px] text-[#1C1C1C] font-normal"
            >
              {feat}
            </Checkbox>
          ))}
          <span 
            onClick={() => setShowAllFeatures(!showAllFeatures)}
            className="text-[#0D6EFD] font-medium cursor-pointer hover:underline mt-1 text-left text-[15px] select-none"
          >
            {showAllFeatures ? 'See less' : 'See all'}
          </span>
        </div>
      ),
    },
    {
      key: '4',
      label: <span className="font-semibold text-[#1C1C1C] text-[16px]">Price range</span>,
      className: '!border-b !border-solid !border-[#DEE2E7]',
      children: (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="flex flex-col gap-1 w-1/2 text-left">
              <span className="text-[13px] text-[#8B96A5]">Min</span>
              <Input
                placeholder="0"
                value={minPrice}
                onChange={(e) => onPriceChange && onPriceChange(e.target.value, maxPrice)}
                className="border-[#DEE2E7] focus:border-[#0D6EFD] rounded-lg h-9 font-sans"
              />
            </div>
            <div className="flex flex-col gap-1 w-1/2 text-left">
              <span className="text-[13px] text-[#8B96A5]">Max</span>
              <Input
                placeholder="999999"
                value={maxPrice}
                onChange={(e) => onPriceChange && onPriceChange(minPrice, e.target.value)}
                className="border-[#DEE2E7] focus:border-[#0D6EFD] rounded-lg h-9 font-sans"
              />
            </div>
          </div>
          <Button
            onClick={handleApplyPrice}
            className="w-full border-[#DEE2E7] hover:border-[#0D6EFD] hover:text-[#0D6EFD] text-[#0D6EFD] font-semibold h-9 rounded-lg shadow-sm cursor-pointer transition-colors duration-150 font-sans mt-1 bg-white"
          >
            Apply
          </Button>
        </div>
      ),
    },
    {
      key: '5',
      label: <span className="font-semibold text-[#1C1C1C] text-[16px]">Condition</span>,
      className: '!border-b !border-solid !border-[#DEE2E7]',
      children: (
        <Radio.Group
          value={selectedCondition}
          onChange={(e) => onConditionChange && onConditionChange(e.target.value)}
          className="flex flex-col gap-2.5 w-full text-left"
        >
          {['Any', 'Refurbished', 'Brand new', 'Old items'].map((cond) => (
            <div key={cond} className="w-full flex items-center py-1.5">
              <Radio value={cond} className="text-[15px] text-[#1C1C1C] font-normal w-full !m-0 text-left">
                {cond}
              </Radio>
            </div>
          ))}
        </Radio.Group>
      ),
    },
    {
      key: '6',
      label: <span className="font-semibold text-[#1C1C1C] text-[16px]">Ratings</span>,
      className: '!border-b !border-solid !border-[#DEE2E7] !rounded-b-none',
      children: (
        <div className="flex flex-col gap-2.5">
          {[5, 4, 3, 2].map((stars) => (
            <Checkbox
              key={stars}
              checked={selectedRatings.includes(stars)}
              onChange={(e) => onRatingChange && onRatingChange(stars, e.target.checked)}
              className="text-[15px] text-[#1C1C1C] font-normal"
            >
              <div className="flex items-center gap-1">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${i < stars ? 'text-[#FF9017]' : 'text-[#DEE2E7]'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </Checkbox>
          ))}
        </div>
      ),
    },
  ]

  return (
    <div className="w-full select-none font-sans">
      <Collapse
        items={collapseItems}
        defaultActiveKey={['1', '2', '3', '4', '5', '6']}
        ghost
        expandIconPosition="end"
        className="w-full text-left bg-transparent border-none filter-collapse"
      />
    </div>
  )
}

export default FiltersSidebar
