import React from 'react'
import { assetPath } from '@/lib/assetPath'

const cards = [
  {
    title: 'Water Conservation',
    body: 'Promotes efficient water usage by targeting the deep roots of trees. This approach helps conserve water resources by delivering water where it’s most needed, reducing wastage through surface evaporation.',
  },
  {
    title: 'Tree Health and Growth',
    body: 'Providing water to the deep roots of trees, this irrigation system can significantly contribute to the health and growth of trees. Your tree will grow much faster and produce more when it is supplied with enough water.',
  },
  {
    title: 'Youth Initiative',
    body: 'As a teenage Girl Scout, this project demonstrates youth empowerment and leadership. It shows that young people can take the initiative to address environmental issues and make a positive impact in their communities.',
  },
  {
    title: 'Cost-Effective',
    body: 'It provides an affordable alternative to commercial irrigation systems. You can make 5 of these pipes for around $30 using basic materials!',
  },
]

const AboutProject: React.FC = () => {
  return (
    <section
      id="about-the-project"
      className="pt-24 pb-40 md:pb-56"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.55) 35%, rgba(21, 31, 51, 0.6) 75%, rgb(21, 31, 51) 100%), url(${assetPath('/Images/savewatersaveplanet/about-project-mountains.webp')})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center bottom',
      }}
    >
      <div className="sw-container">
        <h2 className="sw-heading mb-14">About The Project</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c) => (
            <div
              key={c.title}
              className="bg-white/85 backdrop-blur-sm border-l-2 border-t-2 border-[#e8e3c9] rounded-tl-lg p-5"
            >
              <h3 className="font-[family-name:var(--font-open-sans)] font-bold uppercase tracking-wider text-sm text-[#222] mb-3">
                {c.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#444]">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutProject
