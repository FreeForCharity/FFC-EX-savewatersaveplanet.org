import React from 'react'
import Link from 'next/link'

// "How?" with the project's YouTube video, as on the original home page.
const How: React.FC = () => {
  return (
    <section id="how" className="py-16 md:py-24 bg-white">
      <div className="sw-container grid md:grid-cols-2 gap-10 items-center">
        <div className="relative w-full aspect-video shadow-lg">
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube-nocookie.com/embed/mY22ZBt2Fs0"
            title="How to make a deep-watering irrigation pipe (YouTube)"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <div>
          <h2 className="text-3xl text-center mb-8">How?</h2>
          <p className="text-lg leading-relaxed text-black mb-4">
            Using our step by step instructions, you can make a deep-watering irrigation pipe at
            home using basic materials from a hardware store, Lowe&rsquo;s. The pipe is specifically
            designed to water the deep roots of the tree for a longer time compared to the higher
            parts of the tree&rsquo;s roots, which will help water more efficiently.
          </p>
          <Link
            href="/how-to-make-your-own"
            className="text-lg text-[color:var(--sw-primary)] hover:underline"
          >
            Click here to learn more.
          </Link>
        </div>
      </div>
    </section>
  )
}

export default How
