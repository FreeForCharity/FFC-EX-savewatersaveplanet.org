import React from 'react'
import Hero from '@/components/home-page/Hero'
import SavingWater from '@/components/home-page/SavingWater'
import Impact from '@/components/home-page/Impact'
import How from '@/components/home-page/How'
import AboutProject from '@/components/home-page/AboutProject'
import AboutMe from '@/components/home-page/AboutMe'
import Gallery from '@/components/home-page/Gallery'
import GetInTouch from '@/components/home-page/GetInTouch'

// Section order and content follow the original WordPress home page.
const HomePage = () => {
  return (
    <div>
      <Hero />
      <SavingWater />
      <Impact />
      <How />
      <AboutProject />
      <AboutMe />
      <Gallery />
      <GetInTouch />
    </div>
  )
}

export default HomePage
