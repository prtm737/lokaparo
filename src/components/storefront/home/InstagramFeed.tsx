'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Instagram, ExternalLink } from 'lucide-react'
import { SafeImage } from '@/components/ui/SafeImage'
import { supabase } from '@/lib/supabase'

interface FeedImage {
  id: string
  url: string
  link?: string
}

export function InstagramFeed() {
  const [images, setImages] = useState<FeedImage[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchSocial() {
      const { data, error } = await supabase
        .from('social_posts')
        .select('*')
        .eq('is_active', true)
        .order('sort_order')
      
      if (!error && data && data.length > 0) {
        setImages(data.map(item => ({
          id: item.id,
          url: item.image_url,
          link: item.post_url
        })))
      }
      setIsLoading(false)
    }
    fetchSocial()
  }, [])

  const defaultImages = [
    { id: '1', url: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&q=80&w=800', link: '#' },
    { id: '2', url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800', link: '#' },
    { id: '3', url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=800', link: '#' },
    { id: '4', url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800', link: '#' },
  ]

  const displayImages = images.length > 0 ? images : defaultImages
  const repeatedImages = [...displayImages, ...displayImages, ...displayImages, ...displayImages].slice(0, 16)

  if (isLoading) return null

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container-custom mb-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="heading-section text-text-primary mb-2">Social Feed</h2>
            <p className="label-caps text-muga-gold">Follow our journey @lokaparo</p>
          </div>
          <a 
            href="https://instagram.com/lokaparo" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-fit flex items-center gap-3 bg-text-primary text-white px-8 py-4 rounded-full hover:bg-muga-gold transition-all duration-500 shadow-xl shadow-black/5"
          >
            <Instagram size={20} />
            <span className="font-sans text-sm font-bold tracking-widest uppercase">Follow Us</span>
          </a>
        </div>
      </div>

      <div className="relative flex">
        <motion.div 
          animate={{ x: [0, -2400] }}
          transition={{ 
            duration: 50, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex gap-6 md:gap-10 pr-6 md:pr-10"
        >
          {repeatedImages.map((image, i) => (
            <a 
              key={`${image.id}-${i}`} 
              href={image.link || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-[300px] md:w-[450px] aspect-[4/5] rounded-[40px] overflow-hidden group shrink-0 shadow-2xl"
            >
              <SafeImage
                src={image.url}
                alt="Instagram post"
                fill
                className="object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                fallbackSrc="/placeholder-hero.png"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col items-center justify-center gap-4 backdrop-blur-[2px]">
                 <div className="w-16 h-16 rounded-full bg-white text-text-primary flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-700 shadow-2xl">
                    <ExternalLink size={24} />
                 </div>
                 <span className="text-white font-sans text-xs font-bold tracking-[0.3em] uppercase translate-y-4 group-hover:translate-y-0 transition-all duration-700">View on Instagram</span>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
