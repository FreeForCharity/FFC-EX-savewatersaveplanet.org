import React from 'react'
import { assetPath } from '@/lib/assetPath'

const AboutMe: React.FC = () => {
  return (
    <section id="about-me" className="bg-[color:var(--sw-navy)] text-white py-16 md:py-24">
      <div className="sw-container grid md:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="sw-heading text-white mb-12">About Me</h2>
          <p className="text-lg leading-relaxed">
            Hi! My name is Elina and I&rsquo;m a 16 year old girl scout who started this nonprofit
            project as my Gold Award. It&rsquo;s purpose to help homeowners save up to 50% of the
            water they use for their backyard by making their own DIY irrigation pipe at home.
          </p>
        </div>
        <img
          src={assetPath('/Images/savewatersaveplanet/pipe-diagram.png')}
          alt="Elina, the Girl Scout who started Saving Water Saves the Planet"
          loading="lazy"
          width={1468}
          height={1100}
          className="w-full md:mt-28"
        />
      </div>
    </section>
  )
}

export default AboutMe
