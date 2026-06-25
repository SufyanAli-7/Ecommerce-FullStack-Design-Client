import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import ProductListingPage from './Product/ProductListingPage'
import Header from '@/components/Header'
import Footer from '@/components/Footer'    

const Frontend = () => {
    return (
        <>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<ProductListingPage />} />
            </Routes>
            <Footer />
        </>
    )
}

export default Frontend