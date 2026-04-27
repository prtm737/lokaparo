'use client'

import { motion } from 'framer-motion'
import { useSiteSettings } from '@/hooks/useSiteSettings'

export function BrandStory() {
  const { settings } = useSiteSettings()

  return (
    <div className="w-full bg-page-secondary py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-serif italic text-2xl md:text-3xl lg:text-4xl text-text-secondary max-w-4xl mx-auto leading-relaxed"
        >
          {settings.brand_story_text || '"From the looms of Sualkuchi to your wardrobe — every thread tells a story."'}
        </motion.p>
      </div>
    </div>
  )
}
