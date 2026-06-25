import React from 'react'
import Hero from './Hero'
import DealsOffers from './DealsOffers'
import BlockItems from './BlockItems'
import TechItems from './TechItems'
import RecommendItems from './RecommendItems'
import Services from './Services'
import Subscribe from './Subscribe'

const Home = () => {
    return (
        <>
            <Hero />
            <DealsOffers />
            <BlockItems />
            <TechItems />
            <RecommendItems />
            <Services />
            <Subscribe />
        </>
    )
}

export default Home