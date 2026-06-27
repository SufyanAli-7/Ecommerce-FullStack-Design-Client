import React from 'react'
import { useNavigate } from 'react-router-dom'
import product1 from '../../../assets/Product1.png'
import product2 from '../../../assets/Product2.png'
import product3 from '../../../assets/Product3.png'
import product4 from '../../../assets/Product4.png'
import product5 from '../../../assets/Product5.png'
import softChairs from '../../../assets/Soft chairs.png'
import tableLamp from '../../../assets/Table Lamp.png'
import airMattress from '../../../assets/Air Mattress.png'
import kitchenMixer from '../../../assets/Kitchen mixer.png'
import dragonTree from '../../../assets/Dragon Tree.png'

const RecommendItems = ({ products = [] }) => {
  const navigate = useNavigate()
  const defaultProducts = [
    {
      id: 1,
      price: '$10.30',
      title: 'T-shirts with multiple colors for men',
      image: product4,
    },
    {
      id: 2,
      price: '$12.50',
      title: 'Jeans bag travel for men',
      image: tableLamp,
    },
    {
      id: 3,
      price: '$34.00',
      title: 'Leather wallet brown color',
      image: product2,
    },
    {
      id: 4,
      price: '$99.00',
      title: 'Inflatable pool air mattress',
      image: airMattress,
    },
    {
      id: 5,
      price: '$19.00',
      title: 'Yellow fabric soft armchair',
      image: softChairs,
    },
    {
      id: 6,
      price: '$19.99',
      title: 'Smartwatch series 5 sports',
      image: product1,
    },
    {
      id: 7,
      price: '$89.00',
      title: 'Sleek metal kitchen mixer',
      image: kitchenMixer,
    },
    {
      id: 8,
      price: '$80.00',
      title: 'GoPro action camera sports',
      image: product3,
    },
    {
      id: 9,
      price: '$10.00',
      title: 'Indoor decorative dragon tree',
      image: dragonTree,
    },
    {
      id: 10,
      price: '$190.00',
      title: 'Smartphones 5G dual SIM',
      image: product5,
    },
  ];

  const displayProducts = products.length > 0 ? products : defaultProducts;

  return (
    <div className="w-full bg-[#F7FAFC] py-4 lg:py-6 font-sans">
      <div className="max-w-360 mx-auto px-4 md:px-8 xl:px-32.5">
        
        {/* Title */}
        <h2 className="text-[#1C1C1C] text-[18px] lg:text-[24px] font-semibold tracking-tight mb-5 lg:mb-6">
          Recommended items
        </h2>

        {/* Responsive Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-5">
          {displayProducts.map((item) => {
            const itemId = item._id || item.id;
            const itemPrice = typeof item.price === 'number' ? `$${item.price.toFixed(2)}` : item.price;
            
            return (
              <div
                key={itemId}
                onClick={() => navigate(`/product/${itemId}`)}
                className="bg-white border border-[#E3E8EE] rounded-lg p-3 lg:p-4 flex flex-col justify-between hover:shadow-md transition-shadow duration-200 cursor-pointer select-none"
              >
                {/* Product Image */}
                <div className="h-30 lg:h-37.5 flex items-center justify-center bg-transparent">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-200"
                  />
                </div>

                {/* Product Details */}
                <div className="mt-3 text-left flex flex-col">
                  <span className="text-[#1C1C1C] text-[16px] font-semibold leading-tight">
                    {itemPrice}
                  </span>
                  <span className="text-[#606060] text-[13px] lg:text-[14px] font-normal leading-tight mt-1 line-clamp-2 h-10 overflow-hidden">
                    {item.title}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  )
}

export default RecommendItems
