'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

export function MugaEdit() {
  return (
    <section className="w-full bg-muga-gold-light py-24 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center gap-16 lg:gap-24 relative z-10">
        
        {/* Image Side */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 relative aspect-[3/4] md:aspect-[4/5] rounded-sm overflow-hidden"
        >
          <Image
            src="https://images.unsplash.com/photo-1610030469983-98e550d615ef?q=80&w=1200&auto=format&fit=crop"
            alt="The Muga Edit"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>

        {/* Content Side */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-start">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-sans text-muga-gold-deep text-[13px] uppercase tracking-widest font-medium mb-4"
          >
            Featured Collection
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-section text-text-primary mb-6"
          >
            The Muga Edit
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-[16px] text-text-secondary mb-10 leading-relaxed max-w-lg"
          >
            Discover the rare, golden lustre of pure Muga Silk. Handwoven by master artisans in Sualkuchi, each piece carries the legacy of Assamese royalty and timeless elegance.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link href="/collections/muga-silk">
              <Button variant="secondary" size="lg">
                Explore the Edit
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
