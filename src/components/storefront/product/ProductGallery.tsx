'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ProductGallery({ images }: { images: string[] }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [activeMobileIndex, setActiveMobileIndex] = useState(0)

  if (!images || images.length === 0) return null

  return (
    <>
      {/* Desktop Vertical Stack */}
      <div className="hidden md:flex flex-col gap-6">
        {images.map((img, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="aspect-[3/4] relative bg-neutral-skeleton cursor-zoom-in overflow-hidden rounded-sm group" 
            onClick={() => setSelectedImage(img)}
          >
            <Image 
              src={img} 
              alt={`Product View ${i + 1}`} 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-1000" 
              priority={i === 0}
            />
          </motion.div>
        ))}
      </div>

      {/* Mobile Carousel with Thumbnails */}
      <div className="md:hidden space-y-4">
        <div className="relative aspect-[3/4] w-full bg-neutral-skeleton rounded-sm overflow-hidden group">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMobileIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="absolute inset-0"
              onClick={() => setSelectedImage(images[activeMobileIndex])}
            >
              <Image 
                src={images[activeMobileIndex]} 
                alt={`Product View ${activeMobileIndex + 1}`} 
                fill 
                className="object-cover" 
                priority 
              />
            </motion.div>
          </AnimatePresence>
          
          {/* Mobile Nav Arrows */}
          <button 
            onClick={() => setActiveMobileIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full shadow-md z-10"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={() => setActiveMobileIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full shadow-md z-10"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Small Thumbnails Below */}
        <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
          {images.map((img, i) => (
            <button 
              key={i} 
              onClick={() => setActiveMobileIndex(i)}
              className={cn(
                "shrink-0 w-20 aspect-square relative rounded-sm overflow-hidden border-2 transition-all",
                activeMobileIndex === i ? "border-gamusa-red" : "border-transparent opacity-60"
              )}
            >
              <Image src={img} alt={`Thumb ${i}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-page-bg flex flex-col"
          >
            <div className="flex justify-end p-6 relative z-10">
              <button onClick={() => setSelectedImage(null)} className="p-2 bg-white/50 backdrop-blur rounded-full hover:bg-white transition-colors text-text-primary">
                <X size={24} />
              </button>
            </div>
            <div className="flex-1 relative pb-6 px-6">
              <Image src={selectedImage} alt="Product Fullscreen" fill className="object-contain" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
