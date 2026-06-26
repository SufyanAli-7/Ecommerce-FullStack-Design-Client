import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import ProductListingPage from './Product/ProductListingPage'
import ProductDetailPage from './Product/ProductDetailPage'
import CartPage from './Cart/CartPage'
import Header from '@/components/Header'
import Footer from '@/components/Footer'    
import Page404 from '@/components/Misc/Page404'

const Frontend = () => {
    return (
        <>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<ProductListingPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/product" element={<ProductDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path='*' element={<Page404 />} />
            </Routes>
            <Footer />
        </>
    )
}

export default Frontend