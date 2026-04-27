'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface ArtisanCardProps {
  artisan: {
    slug: string
    name: string
    photo_url: string
    craft_specialty: string
    region: string
    short_bio: string
  }
}

export function ArtisanCard({ artisan }: ArtisanCardProps) {
  return (
    <motion.div 
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 32 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.65 }}
      className="card group overflow-hidden flex flex-col md:flex-row items-stretch"
    >
      <div className="relative w-full md:w-2/5 aspect-square md:aspect-auto overflow-hidden">
        <Image
          src={artisan.photo_url}
          alt={artisan.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 40vw"
        />
      </div>
      <div className="flex-1 p-6 md:p-8 flex flex-col justify-center bg-card-bg">
        <div className="mb-4">
          <h3 className="font-serif text-2xl md:text-3xl text-text-primary mb-1">{artisan.name}</h3>
          <p className="font-sans text-sm tracking-wide text-muga-gold-deep uppercase">
            {artisan.craft_specialty} • {artisan.region}
          </p>
        </div>
        <p className="font-sans text-text-secondary text-[15px] italic mb-6 leading-relaxed border-l-2 border-gamusa-red pl-4">
          "{artisan.short_bio}"
        </p>
        <Link 
          href={`/artisans/${artisan.slug}`}
          className="inline-flex items-center gap-2 font-sans font-medium text-gamusa-red hover:text-gamusa-red-hover transition-colors mt-auto"
        >
          Read Their Story
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  )
}
