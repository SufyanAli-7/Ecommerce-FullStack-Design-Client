import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Tag, Button } from 'antd'
import { PlusCircleOutlined, ShoppingOutlined } from '@ant-design/icons'

const Hero = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const isAdmin = user?.role === 'admin'

  return (
    <div className="w-full p-4 sm:p-10 font-sans flex items-center justify-center min-h-[400px]">
      <div 
        className="w-full max-w-2xl rounded-2xl p-8 sm:p-12 flex flex-col justify-center text-white select-none relative overflow-hidden shadow-md"
        style={{
          background: 'linear-gradient(135deg, #0D6EFD 0%, #004dc7 100%)',
        }}
      >
        {/* Background decorative shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-12 -translate-y-12"></div>
        <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-blue-400/20 rounded-full blur-2xl"></div>

        <div className="relative z-10 text-left">
          <Tag className="bg-white/20 text-white border-none font-semibold px-2.5 py-0.5 rounded-full mb-4 text-xs uppercase tracking-wider">
            {isAdmin ? 'Admin Dashboard' : 'User Portal'}
          </Tag>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Welcome back, {user?.userName || 'User'}!
          </h1>
          <p className="text-sm sm:text-base text-blue-100 font-normal leading-relaxed mb-6">
            {isAdmin 
              ? 'You have successfully logged in to the Administrative Management Dashboard.'
              : 'You have successfully logged in to your personal Customer Dashboard.'
            }
          </p>
          <div>
            {isAdmin ? (
              <Button 
                type="default"
                icon={<PlusCircleOutlined className="text-[#0D6EFD]" />}
                className="bg-white text-[#0D6EFD] border-none font-semibold px-6 h-10 rounded-lg cursor-pointer hover:bg-neutral-50 hover:text-[#0b5ed7] transition-all duration-200"
                onClick={() => navigate('/dashboard/products/add')}
              >
                Add Product
              </Button>
            ) : (
              <Button 
                type="default"
                icon={<ShoppingOutlined className="text-[#0D6EFD]" />}
                className="bg-white text-[#0D6EFD] border-none font-semibold px-6 h-10 rounded-lg cursor-pointer hover:bg-neutral-50 hover:text-[#0b5ed7] transition-all duration-200"
                onClick={() => navigate('/products')}
              >
                Go to Products Page
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero