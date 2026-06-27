import React from 'react'
import { Pagination } from 'antd'
import ProductCardList from './ProductCardList'

const ProductList = ({ products = [], currentPage, total, onPageChange }) => {
  return (
    <div className="w-full select-none font-sans flex flex-col">
      {/* Products List */}
      <div className="flex flex-col gap-4.5">
        {products.map((item) => (
          <ProductCardList key={item._id || item.id} product={item} />
        ))}
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-row items-center justify-end mt-6.5 gap-3 w-full">
        <Pagination 
          current={currentPage} 
          pageSize={12}
          total={total} 
          onChange={(page) => {
            onPageChange(page)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          showSizeChanger={false} 
          className="font-sans" 
        />
      </div>
    </div>
  )
}

export default ProductList
