import React from 'react'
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
    return (
        <>
            <Hero />
            <DealsOffers />
            <BlockItems />
            <TechItems />
            <SendRequests />
            <RecommendItems />
            <Services />
            <Country />
            <Subscribe />
        </>
    )
}

export default Home