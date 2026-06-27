import React from 'react'
import { useLocation } from 'react-router-dom'
import Topbar from './Topbar'
import Navbar from './Navbar'

const Header = () => {
  const location = useLocation()
  const hideOnMobile = location.pathname.startsWith('/products') || location.pathname.startsWith('/product') || location.pathname.startsWith('/cart')

  return (
    <>
      <div className={`${hideOnMobile ? 'hidden lg:block' : ''} w-full sticky top-0 z-50 bg-white border-b border-[#DEE2E7]/45 shadow-[0_1px_3px_rgba(0,0,0,0.03)]`}>
        <Topbar />
      </div>
      <div className={hideOnMobile ? 'hidden lg:block w-full' : 'w-full'}>
        <Navbar />
      </div>
    </>
  )
}

export default Header