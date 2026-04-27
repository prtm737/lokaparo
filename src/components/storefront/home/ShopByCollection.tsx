'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { SafeImage } from '@/components/ui/SafeImage'
import { ArrowRight, Sparkles } from 'lucide-react'

interface Category {
  id: string
  name: string
  slug: string
  image_url: string
  description?: string
}

export function ShopByCollection({ categories }: { categories: Category[] }) {
  if (!categories || categories.length === 0) return null

  // We want to prioritize Clothing and Jewellery
  const jewelleryCat = categories.find(c => c.slug === 'jewellery' || c.slug === 'jewelry')
  const clothingCat = categories.find(c => c.slug === 'clothing')
  
  // If we don't find them by slug, just use the first two
  const mainCat = clothingCat || categories[0]
  const secondCat = jewelleryCat || categories[1] || categories[0]

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-muga-gold mb-4"
            >
              <Sparkles size={20} />
              <span className="label-caps text-muga-gold">Curated for you</span>
            </motion.div>
            <h2 className="heading-section text-text-primary mb-6">Shop by Collection</h2>
            <p className="text-text-secondary text-lg">
              Explore our range of handwoven textiles and heritage jewellery, each piece telling a story of Assamese heritage.
            </p>
          </div>
          <Link href="/shop" className="group flex items-center gap-2 text-text-primary hover:text-muga-gold transition-colors font-sans text-[13px] font-bold uppercase tracking-widest">
            View All Collections <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Main Card: Clothing */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] md:aspect-[16/10] group overflow-hidden rounded-sm bg-neutral-skeleton"
          >
            <Link href="/clothing" className="block h-full">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.2 }}
                className="relative h-full w-full"
              >
                <SafeImage
                  src={mainCat.image_url}
                  alt={mainCat.name}
                  fill
                  className="object-cover"
                  fallbackSrc="/clothing.png"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80" />
              <div className="absolute bottom-10 left-10 right-10">
                <motion.span 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-white/70 text-[12px] uppercase tracking-[0.3em] mb-3 block"
                >
                  Premium Heritage
                </motion.span>
                <motion.h3 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="font-serif text-4xl md:text-5xl text-white mb-6"
                >
                  {mainCat.name === 'Jewelry' ? 'Jewellery' : mainCat.name}
                </motion.h3>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="inline-flex items-center gap-3 bg-white text-text-primary px-8 py-3 rounded-full text-[13px] font-bold uppercase tracking-widest hover:bg-muga-gold hover:text-white transition-all shadow-xl"
                >
                  Explore Now
                </motion.div>
              </div>
            </Link>
          </motion.div>

          {/* Secondary Card: Jewellery */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] md:aspect-[16/10] group overflow-hidden rounded-sm bg-neutral-skeleton"
          >
            <Link href="/jewellery" className="block h-full">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.2 }}
                className="relative h-full w-full"
              >
                <SafeImage
                  src={secondCat.image_url}
                  alt={secondCat.name}
                  fill
                  className="object-cover"
                  fallbackSrc="/jewelry.png"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80" />
              <div className="absolute bottom-10 left-10 right-10">
                <motion.span 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-white/70 text-[12px] uppercase tracking-[0.3em] mb-3 block"
                >
                  Authentic Roots
                </motion.span>
                <motion.h3 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="font-serif text-4xl md:text-5xl text-white mb-6"
                >
                  {secondCat.name === 'Jewelry' ? 'Jewellery' : secondCat.name}
                </motion.h3>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="inline-flex items-center gap-3 bg-muga-gold text-white px-8 py-3 rounded-full text-[13px] font-bold uppercase tracking-widest hover:bg-white hover:text-text-primary transition-all shadow-xl"
                >
                  Discover More
                </motion.div>
              </div>
            </Link>
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 flex flex-wrap gap-6">
            <Link href="/shop" className="group flex items-center gap-4 bg-page-secondary text-text-primary hover:bg-page-bg px-10 py-5 rounded-sm border border-neutral-divider transition-all shadow-sm">
               <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-muga-gold shadow-sm group-hover:rotate-12 transition-transform">
                  <Sparkles size={16} />
               </div>
               <div>
                  <span className="block font-sans font-bold text-[13px] uppercase tracking-widest">New Arrivals</span>
                  <span className="block text-[11px] text-text-secondary opacity-80">Explore latest designs</span>
               </div>
            </Link>
            
            <Link href="/shop" className="group flex items-center gap-4 bg-gamusa-red text-white hover:bg-[#A0291B] px-10 py-5 rounded-sm transition-all shadow-lg">
               <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <ArrowRight size={18} />
               </div>
               <div>
                  <span className="block font-sans font-bold text-[13px] uppercase tracking-widest">Sale Collection</span>
                  <span className="block text-[11px] text-white/70">Up to 30% off</span>
               </div>
            </Link>
          </div>
          
          <div className="md:col-span-4 hidden lg:block">
             <p className="text-text-secondary text-[14px] leading-relaxed italic text-right border-r-2 border-muga-gold pr-6">
                "Our mission is to bring the timeless beauty of Assamese craft to the modern world, ensuring every piece is a sustainable work of art."
             </p>
          </div>
        </div>
      </div>
    </section>
  )
}
