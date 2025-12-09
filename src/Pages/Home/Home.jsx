import React from 'react'
import Hero from "../../Components/HomeComponents/HeroSection/Hero"
import Detail from '../../Components/HomeComponents/Detail Section/Detail'
import ThirdComponent from '../../Components/HomeComponents/ThirdComponent/ThirdComponent'
import TextVideo from '../../Components/HomeComponents/TextVideo/TextVideo'
import { Context } from '../../Components/Hook/UseContext'
import Banner from '../../Components/Resuable Component/Banner/Banner'

const Home = () => {
  const data = {
    bannerTitle: "Vous êtes au bon endroit.",
  };
  return (
    <Context.Provider value={data}>
      <Hero />
      <Detail />
      <TextVideo />
      <ThirdComponent />
      <Banner  />
    </Context.Provider>
  )
}

export default Home
