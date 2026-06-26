import React from 'react'
import { useLocation } from 'react-router-dom'
import TopFooter from './TopFooter'
import BottomFooter from './BottomFooter'

const Footer = () => {
  const location = useLocation()
  const hideOnMobile = location.pathname.startsWith('/products') || location.pathname.startsWith('/product') || location.pathname.startsWith('/cart')

  return (
    <footer className={hideOnMobile ? 'hidden lg:block w-full mt-auto' : 'w-full mt-auto'}>
      <TopFooter />
      <BottomFooter />
    </footer>
  )
}

export default Footer