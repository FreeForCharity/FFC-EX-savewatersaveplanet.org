import React from 'react'
import { assetPath } from '@/lib/assetPath'

const SavingWater: React.FC = () => {
  return (
    <section id="saving-water" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="grid md:grid-cols-2 items-center gap-12">
        <div className="px-6 md:pl-[20%] md:pr-6">
          <h2 className="sw-heading mb-8">Saving water</h2>
          <p className="text-lg leading-[1.85]">
            Only a mere 2% of our planet&rsquo;s water is available as drinkable freshwater. The
            remaining 98% is comprised of saltwater, making it unfit for human consumption and most
            everyday uses. This limited freshwater resource is responsible is needed for our
            ever-growing global population, which currently stands at 8.1 billion people. By
            adopting water-saving practices and innovative solutions like our homemade irrigation
            system, we can make a significant difference in conserving this precious 2% of
            freshwater. This not only benefits us today but also ensures a sustainable water supply
            for future generations.
          </p>
        </div>
        <div className="relative shadow-2xl md:rounded-l-md overflow-hidden">
          <img
            src={assetPath('/Images/savewatersaveplanet/saving-water-unsplash.webp')}
            alt="Water flowing over rocks"
            loading="lazy"
            width={1600}
            height={1067}
            className="w-full h-[360px] md:h-[440px] object-cover"
          />
          <p className="bg-[color:var(--sw-slate)] text-white text-[11px] font-bold uppercase tracking-[0.2em] text-center py-8">
            Photo by{' '}
            <a
              className="text-[#9fd4ff] hover:underline"
              href="https://unsplash.com/@dsinoca?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText"
              target="_blank"
              rel="noopener noreferrer"
            >
              Daniel Sinoca
            </a>{' '}
            on{' '}
            <a
              className="text-[#9fd4ff] hover:underline"
              href="https://unsplash.com/photos/AANCLsb0sU0?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText"
              target="_blank"
              rel="noopener noreferrer"
            >
              Unsplash
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default SavingWater
