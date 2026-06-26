import React from 'react'
import { useLocation } from 'react-router-dom'
import Topbar from './Topbar'
import Navbar from './Navbar'

const Header = () => {
  const location = useLocation()
  const hideOnMobile = location.pathname.startsWith('/products') || location.pathname.startsWith('/product') || location.pathname.startsWith('/cart')

  return (
    <header className={hideOnMobile ? 'hidden lg:block w-full' : 'w-full'}>
      <Topbar/>
      <Navbar/>
    </header>
  )
}

export default Header