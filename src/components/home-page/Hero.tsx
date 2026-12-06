import React from 'react'
import { assetPath } from '@/lib/assetPath'

// Matches the original site's full-width photo hero.
const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center text-center text-white min-h-[540px] md:min-h-[600px] pt-28 pb-12 px-4"
      style={{
        backgroundImage: `linear-gradient(rgba(165, 206, 199, 0.35) 20%, rgba(21, 31, 51, 0.95) 100%), url(${assetPath('/Images/savewatersaveplanet/hero-orange-tree.webp')})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-4xl">
        <h1 className="text-white text-5xl md:text-7xl lg:text-[86px] leading-[1.15] mb-10">
          Help Us Save Our Beautiful Planet
        </h1>
        <p className="font-bold uppercase tracking-[0.35em] text-lg md:text-2xl mb-6">
          Saving Water Saves the Planet
        </p>
        <p className="text-base">Plant a deep water pipe today to help save your water!</p>
      </div>
    </section>
  )
}

export default Hero
