'use client'

import { ArtisanCard } from '../ArtisanCard'

export function ArtisanSpotlight({ artisan }: { artisan: any }) {
  if (!artisan) return null

  return (
    <section className="py-24 px-6 md:px-16 max-w-[1440px] mx-auto w-full">
      <div className="flex items-end justify-between mb-12">
        <h2 className="heading-section text-text-primary">Artisan Spotlight</h2>
      </div>
      <ArtisanCard artisan={artisan} />
    </section>
  )
}
