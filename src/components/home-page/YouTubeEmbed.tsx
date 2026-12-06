'use client'

import React from 'react'
import { CONSENT_EVENT, readConsent, openCookieSettings, type Consent } from '@/lib/consent'

const VIDEO_ID = 'mY22ZBt2Fs0'

// The video loads only after the visitor accepts cookies. Until then a link to
// YouTube stands in, so the video is never out of reach.
const YouTubeEmbed: React.FC = () => {
  const [consent, setConsent] = React.useState<Consent | null>(null)

  React.useEffect(() => {
    setConsent(readConsent())
    const onChange = (e: Event) => setConsent((e as CustomEvent<Consent>).detail)
    window.addEventListener(CONSENT_EVENT, onChange)
    return () => window.removeEventListener(CONSENT_EVENT, onChange)
  }, [])

  if (consent === 'accepted') {
    return (
      <iframe
        className="absolute inset-0 w-full h-full"
        src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
        title="How to make a deep-watering irrigation pipe (YouTube)"
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    )
  }

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[color:var(--sw-navy)] text-white text-center p-6">
      <p className="text-base">This video is hosted on YouTube, which may set cookies.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={openCookieSettings}
          className="px-4 py-2 text-sm font-semibold bg-white text-[color:var(--sw-navy)]"
        >
          Cookie settings
        </button>
        <a
          href={`https://www.youtube.com/watch?v=${VIDEO_ID}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 text-sm font-semibold border border-white"
        >
          Watch on YouTube
        </a>
      </div>
    </div>
  )
}

export default YouTubeEmbed
