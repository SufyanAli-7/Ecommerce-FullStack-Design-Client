import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Hero from './Hero'
import DealsOffers from './DealsOffers'
import BlockItems from './BlockItems'
import TechItems from './TechItems'
import RecommendItems from './RecommendItems'
import Services from './Services'
import Subscribe from './Subscribe'
import Country from './Country'
import SendRequests from './SendRequests'

const Home = () => {
    const [products, setProducts] = useState([])
    const backendUrl = import.meta.env.VITE_BACKEND_URL || ""

    useEffect(() => {
        axios.get(`${backendUrl}/api/products`)
            .then(res => {
                if (res.data.success) {
                    setProducts(res.data.products)
                }
            })
            .catch(err => {
                console.error("Error fetching homepage products:", err)
            })
    }, [backendUrl])

    // Filter products for various sections
    // 1. Deals & Offers: Show products that have a discount/oldPrice, else first 5 products
    const dealsProducts = products.filter(p => p.oldPrice).slice(0, 5)
    const activeDeals = dealsProducts.length > 0 ? dealsProducts : products.slice(0, 5)

    // 2. BlockItems (Home & Outdoor): Furniture, Home Decor, Home, Kitchen
    const blockProducts = products.filter(p => 
        ['Furniture', 'Home Decor', 'Home', 'Kitchen'].includes(p.category)
    ).slice(0, 8)

    // 3. TechItems (Consumer Electronics): Electronics, Kitchen Appliances
    const techProducts = products.filter(p => 
        ['Electronics', 'Kitchen Appliances'].includes(p.category)
    ).slice(0, 8)

    // 4. RecommendItems: first 10 products
    const recommendProducts = products.slice(0, 10)

    return (
        <>
            <Hero />
            <DealsOffers deals={activeDeals} />
            <BlockItems products={blockProducts} />
            <TechItems products={techProducts} />
            <SendRequests />
            <RecommendItems products={recommendProducts} />
            <Services />
            <Country />
            <Subscribe />
        </>
    )
}

export default Home