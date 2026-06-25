import React from 'react'
import { Pagination, Select } from 'antd'
import ProductCardGrid from './ProductCardGrid'

const ProductGrid = ({ products = [] }) => {
  return (
    <div className="w-full select-none font-sans flex flex-col">
      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4.5">
        {products.map((item) => (
          <ProductCardGrid key={item.id} product={item} />
        ))}
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-row items-center justify-end mt-6.5 gap-3 w-full">
        <Select
          defaultValue="10"
          options={[
            { value: '10', label: 'Show 10' },
            { value: '20', label: 'Show 20' },
            { value: '30', label: 'Show 30' },
          ]}
          className="w-28 text-[14px] font-sans"
        />
        <Pagination defaultCurrent={1} total={30} showSizeChanger={false} className="font-sans" />
      </div>
    </div>
  )
}

export default ProductGrid
