'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

interface PromoBannerProps {
  text: string
  link?: string
  endDate?: string
}

export function PromoBanner({ text, link, endDate }: PromoBannerProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="w-full bg-gradient-to-r from-gamusa-red to-[#A93226] text-white py-12 px-6 text-center"
    >
      <h3 className="font-serif text-2xl md:text-3xl mb-4">{text}</h3>
      {endDate && (
        <p className="font-sans text-[13px] uppercase tracking-widest opacity-80 mb-6">
          Ends soon
        </p>
      )}
      {link && (
        <Link href={link} className="inline-block border border-white/30 hover:border-white px-8 py-3 font-sans text-[13px] uppercase tracking-widest transition-colors">
          Shop the Sale
        </Link>
      )}
    </motion.div>
  )
}
