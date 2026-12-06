import React from 'react'
import { assetPath } from '@/lib/assetPath'

const Impact: React.FC = () => {
  return (
    <section id="impact" className="py-16 md:py-20 bg-white">
      <div className="sw-container">
        <h2 className="sw-heading mb-16">Impact</h2>
        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
          <p className="text-lg leading-relaxed">
            The bar graph on the right measures the total amount of water used to water trees on a
            weekly basis. There are many cities in California, but a few cities are selected to show
            a smaller scale. Half of this water would be wasted due to poor watering methods.
          </p>
          <img
            src={assetPath('/Images/savewatersaveplanet/chart-water-used.png')}
            alt="Bar graph: gallons of water used vs. city (Fremont, Sacramento, Los Angeles)"
            loading="lazy"
            width={489}
            height={303}
            className="w-full max-w-[420px] md:justify-self-center"
          />
        </div>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img
            src={assetPath('/Images/savewatersaveplanet/chart-water-saved.png')}
            alt="Bar graph: amount of water saved (gallons) vs. city (Fremont, Sacramento, Los Angeles)"
            loading="lazy"
            width={600}
            height={371}
            className="w-full max-w-[420px] order-2 md:order-1"
          />
          <p className="text-lg leading-relaxed order-1 md:order-2">
            The graph on the left illustrates the amount of water in gallons that can be saved when
            using our irrigation pipe. The cities are the same as the graph above. Our model can
            save up to fifty percent of the normal amount used, because our system touches the deep
            roots of the tree. This prevents the water from evaporating quickly before the
            trees&rsquo; roots can absorb it, and it&rsquo;s a safe-proof plan to avoid overwatering
            at the same time.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Impact
