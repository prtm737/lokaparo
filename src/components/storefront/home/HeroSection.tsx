'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { SafeImage } from '@/components/ui/SafeImage'
import { Button } from '@/components/ui/Button'
import { Play, Volume2, MessageSquare, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { useCart } from '@/hooks/useCart'
import { toast } from 'react-hot-toast'

interface Slide {
  id: string
  image_url: string
  heading: string
  assamese_subheading: string
  cta_text: string
  cta_link: string
  secondary_image_url?: string
  feature_product_name?: string
  feature_product_tagline?: string
  feature_product_price?: number
  feature_product_link?: string
  feature_product_id?: string
}

export function HeroSection({ slides }: { slides: Slide[] }) {
  const { settings } = useSiteSettings()
  const { addItem } = useCart()
  const [current, setCurrent] = useState(0)
  const [isAdding, setIsAdding] = useState(false)

  useEffect(() => {
    if (!slides || slides.length <= 1) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [slides])

  if (!slides || slides.length === 0) {
    return (
      <div className="h-[80vh] bg-page-bg flex items-center justify-center">
         <p className="text-text-secondary font-serif italic text-2xl">Our artisans are preparing the new collection...</p>
      </div>
    )
  }

  const slide = slides[current]

  return (
    <div className="relative w-full h-screen min-h-[800px] overflow-hidden bg-[#EAE4D9]">
      {/* Background Images with Zoom Effect */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 2.5, ease: [0.23, 1, 0.32, 1] }}
          className="absolute inset-0"
        >
          <SafeImage
            src={slide.image_url}
            alt={slide.heading || 'Hero image'}
            fill
            className="object-cover"
            priority
            fallbackSrc="/placeholder-hero.png"
          />
          {/* Cinematic Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left: Heading & Meta */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id}
                  className="space-y-8"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <span className="inline-block px-4 py-2 rounded-full bg-muga-gold/20 backdrop-blur-md border border-muga-gold/30 text-muga-gold text-[12px] font-bold uppercase tracking-[0.3em] mb-6">
                      Handcrafted in Assam
                    </span>
                    <h1 className="text-6xl md:text-8xl font-serif text-white leading-[1.1] drop-shadow-2xl">
                      {slide.heading.split(' ').map((word, i) => (
                        <span key={i} className="inline-block mr-[0.2em]">
                          {word.split('').map((char, j) => (
                            <motion.span
                              key={j}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.1 + j * 0.03, duration: 0.8 }}
                              className="inline-block"
                            >
                              {char}
                            </motion.span>
                          ))}
                        </span>
                      ))}
                    </h1>
                  </motion.div>

                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 1 }}
                    className="text-xl md:text-2xl text-white/80 font-sans max-w-xl leading-relaxed italic"
                  >
                    {slide.assamese_subheading}
                  </motion.p>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="flex flex-wrap gap-6 pt-4"
                  >
                    <Link href={slide.cta_link || '/collections'}>
                      <button className="bg-white text-text-primary hover:bg-muga-gold hover:text-white px-10 py-5 rounded-full font-sans text-[14px] font-bold uppercase tracking-[0.2em] transition-all flex items-center gap-4 group shadow-2xl">
                        {slide.cta_text}
                        <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                      </button>
                    </Link>
                    <button className="px-10 py-5 rounded-full border border-white/30 text-white font-sans text-[14px] font-bold uppercase tracking-[0.2em] hover:bg-white/10 transition-all backdrop-blur-sm">
                      View Lookbook
                    </button>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Floating Card */}
            <div className="hidden lg:flex lg:col-span-5 justify-end">
               <motion.div
                 initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                 animate={{ opacity: 1, scale: 1, rotate: 0 }}
                 transition={{ delay: 1, duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
                 className="relative group"
               >
                 <div className="absolute -inset-4 bg-muga-gold/20 blur-3xl rounded-full opacity-50 group-hover:opacity-80 transition-opacity" />
                 <div className="relative w-80 bg-white/10 backdrop-blur-2xl border border-white/20 p-6 rounded-[40px] shadow-2xl overflow-hidden">
                    <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden mb-6">
                      <SafeImage 
                        src={slide.secondary_image_url || slide.image_url} 
                        alt="Collection Preview" 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-1000" 
                        fallbackSrc="/jewelry.png"
                      />
                      <div className="absolute top-4 left-4">
                         <span className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-text-primary">
                            New Arrival
                         </span>
                      </div>
                    </div>
                    <div className="space-y-1">
                       <h3 className="font-serif text-2xl text-white">{slide.feature_product_name || 'Pure Muga Silk'}</h3>
                       <p className="text-white/60 text-sm font-sans uppercase tracking-[0.2em]">{slide.feature_product_tagline || 'The Golden Thread'}</p>
                    </div>
                    <div className="mt-6 flex items-center justify-between">
                       <span className="text-white font-sans font-bold">₹ {(slide.feature_product_price || 24999).toLocaleString()}</span>
                       <div className="flex gap-2">
                         <button 
                           onClick={(e) => {
                             e.preventDefault()
                             setIsAdding(true)
                             addItem({
                               id: slide.feature_product_id || slide.id,
                               product_id: slide.feature_product_id || slide.id,
                               title: slide.feature_product_name || 'Pure Muga Silk',
                               price: slide.feature_product_price || 24999,
                               image_url: slide.secondary_image_url || slide.image_url,
                               quantity: 1
                             })
                             toast.success('Added to heritage bag')
                             setIsAdding(false)
                           }}
                           className="px-4 py-2 bg-muga-gold text-white text-[12px] font-bold uppercase tracking-widest rounded-full hover:bg-white hover:text-muga-gold transition-all"
                         >
                           Add to Cart
                         </button>
                         <Link href={slide.feature_product_link || slide.cta_link}>
                            <div className="w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-muga-gold transition-colors">
                               <ArrowRight size={18} />
                            </div>
                         </Link>
                       </div>
                    </div>
                 </div>
               </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interface */}
      <div className="absolute bottom-12 left-0 right-0 z-20">
        <div className="container-custom flex items-end justify-between">
          {/* Progress Indicators */}
          <div className="flex gap-4">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="group relative flex flex-col gap-2"
              >
                <span className={cn(
                  "text-[10px] font-bold transition-colors",
                  i === current ? "text-muga-gold" : "text-white/40"
                )}>
                  0{i + 1}
                </span>
                <div className="h-1 w-24 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: i === current ? '100%' : '0%' }}
                    transition={{ duration: i === current ? 8 : 0.3, ease: "linear" }}
                    className="h-full bg-muga-gold"
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Social & Audio */}
          <div className="flex items-center gap-6">
             <motion.button 
               whileHover={{ scale: 1.1 }}
               whileTap={{ scale: 0.9 }}
               className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 backdrop-blur-md transition-colors"
             >
               <Volume2 size={20} />
             </motion.button>
             <Link 
               href={`https://wa.me/${(settings.whatsapp_number || '6900921879').replace(/[^0-9]/g, '')}`} 
               target="_blank"
             >
               <motion.button 
                 whileHover={{ scale: 1.1 }}
                 whileTap={{ scale: 0.9 }}
                 className="w-14 h-14 rounded-full bg-gamusa-red text-white flex items-center justify-center shadow-2xl"
               >
                 <MessageSquare size={20} />
               </motion.button>
             </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
