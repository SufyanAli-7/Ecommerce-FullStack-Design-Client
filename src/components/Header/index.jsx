import React from 'react'
import { useLocation } from 'react-router-dom'
import Topbar from './Topbar'
import Navbar from './Navbar'

const Header = () => {
  const location = useLocation()
  const hideOnMobile = location.pathname.startsWith('/products') || location.pathname.startsWith('/product') || location.pathname.startsWith('/cart')

  return (
    <header className={`${hideOnMobile ? 'hidden lg:block' : ''} w-full sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm`}>
      <Topbar/>
      <Navbar/>
    </header>
  )
}

export default Header