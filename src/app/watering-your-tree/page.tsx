import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/watering-your-tree' },
  title: 'Watering Your Tree',
  description:
    'How much water does your tree need? About 10 gallons for every inch of trunk diameter, measured as DBH.',
}

// Text carried over verbatim from the original WordPress "Watering Your Tree" page.
const WateringPage = () => {
  return (
    <article className="pt-32 md:pt-40 pb-24 bg-white">
      <div className="sw-container max-w-3xl text-lg leading-relaxed">
        <h1 className="sw-heading mb-10">Watering Your Tree</h1>
        <p className="mb-6">
          The amount of water a tree needs depends on its age, species, and weather conditions.
          However, its loosely based around 10 gallons for every inch of its trunks&rsquo; diameter.
        </p>
        <p className="mb-3">To calculate tree trunk diameter:</p>
        <ol className="list-decimal pl-6 space-y-1">
          <li>Measure circumference of tree around 4.5 feet above the ground.</li>
          <li>Divide the circumference by pi (3.1418..)</li>
          <li>
            Result is known as DBH (Diameter at breast height) which is why it needed to be measured
            at 4.5 above ground.
          </li>
        </ol>
      </div>
    </article>
  )
}

export default WateringPage
