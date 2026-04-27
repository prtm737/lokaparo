'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

interface Testimonial {
  id: string
  name: string
  location?: string
  rating: number
  body: string
}

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials || testimonials.length === 0) return null

  // Duplicate for infinite scroll effect
  const duplicated = [...testimonials, ...testimonials, ...testimonials]

  return (
    <section className="py-24 overflow-hidden bg-page-bg">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 mb-12">
        <h2 className="heading-section text-text-primary text-center">Loved by You</h2>
      </div>

      <div className="relative w-full flex overflow-hidden">
        <motion.div 
          className="flex gap-6 px-6"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
        >
          {duplicated.map((testimonial, i) => (
            <div 
              key={`${testimonial.id}-${i}`} 
              className="w-[320px] md:w-[400px] shrink-0 p-8 rounded-md bg-card-bg border border-neutral-border-default flex flex-col"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, idx) => (
                  <Star 
                    key={idx} 
                    size={16} 
                    className={idx < testimonial.rating ? "text-muga-gold fill-muga-gold" : "text-neutral-skeleton fill-neutral-skeleton"} 
                  />
                ))}
              </div>
              <p className="font-sans text-[15px] text-text-primary leading-relaxed italic mb-8 flex-1">
                "{testimonial.body}"
              </p>
              <div>
                <p className="font-sans font-medium text-[14px] text-text-primary">{testimonial.name}</p>
                {testimonial.location && (
                  <p className="font-sans text-[13px] text-text-secondary">{testimonial.location}</p>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
