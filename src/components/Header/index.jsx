import React from 'react'
import { useLocation } from 'react-router-dom'
import Topbar from './Topbar'
import Navbar from './Navbar'

const Header = () => {
  const location = useLocation()
  const isProductsPage = location.pathname === '/products'

  return (
    <header className={isProductsPage ? 'hidden lg:block w-full' : 'w-full'}>
      <Topbar/>
      <Navbar/>
    </header>
  )
}

export default Header