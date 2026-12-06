import React from 'react'
import { assetPath } from '@/lib/assetPath'

const galleryImages = [
  { src: 'gallery-1.webp', alt: 'Deep-watering pipe installed in soil.' },
  { src: 'gallery-2.webp', alt: 'Finished pipe installed near a fence.' },
  { src: 'gallery-3.webp', alt: 'Pipe lid among rocks at the base of a tree.' },
  { src: 'gallery-4.webp', alt: 'Pipe installed beside a drip line in a planting bed.' },
  { src: 'gallery-5.webp', alt: 'Pipe installed in a shady garden bed.' },
  { src: 'gallery-6.webp', alt: 'Pipe installed under an orange tree.' },
  { src: 'gallery-7.webp', alt: 'Pipe ready for installation.' },
  { src: 'gallery-8.webp', alt: 'Pipe installed in a rock bed.' },
  { src: 'gallery-9.webp', alt: 'Pipe installed among river rocks.' },
]

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-16 md:py-20 bg-white">
      <div className="sw-container">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#2b5c82] mb-4">
            Pipes that homeowners have already installed
          </p>
          <h2 className="sw-heading-plex font-medium text-3xl md:text-[46px] text-black leading-tight">
            Deep Water Pipe Irrigation Gallery
          </h2>
        </div>
        <div className="columns-1 sm:columns-2 md:columns-3 gap-10 [&>*]:mb-6">
          {galleryImages.map((img) => (
            <a
              key={img.src}
              href={assetPath(`/Images/savewatersaveplanet/${img.src}`)}
              target="_blank"
              rel="noopener"
              className="block break-inside-avoid"
            >
              <img
                src={assetPath(`/Images/savewatersaveplanet/${img.src}`)}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="w-full rounded"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
