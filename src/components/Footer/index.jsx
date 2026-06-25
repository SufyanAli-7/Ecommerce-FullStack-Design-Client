import React from 'react'
import { useLocation } from 'react-router-dom'
import TopFooter from './TopFooter'
import BottomFooter from './BottomFooter'

const Footer = () => {
  const location = useLocation()
  const isProductsPage = location.pathname === '/products'

  return (
    <footer className={isProductsPage ? 'hidden lg:block w-full mt-auto' : 'w-full mt-auto'}>
      <TopFooter />
      <BottomFooter />
    </footer>
  )
}

export default Footer