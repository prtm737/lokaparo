'use client'

import { motion } from 'framer-motion'
import { ProductCard } from '../ProductCard'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export function ProductGrid({ 
  title, 
  products, 
  viewAllLink 
}: { 
  title: string
  products: any[]
  viewAllLink?: string 
}) {
  if (!products || products.length === 0) return null

  return (
    <section className="py-24 px-6 md:px-16 max-w-[1440px] mx-auto w-full">
      <div className="flex items-end justify-between mb-12">
        <h2 className="heading-section text-text-primary">{title}</h2>
        {viewAllLink && (
          <Link href={viewAllLink} className="hidden md:inline-flex font-sans text-[13px] font-medium tracking-widest uppercase text-gamusa-red hover:text-gamusa-red-hover transition-colors">
            View All
          </Link>
        )}
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {products.map((product, i) => (
          <motion.div
            key={product.slug}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.65, delay: i * 0.07 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
      
      {viewAllLink && (
        <div className="mt-12 text-center md:hidden">
          <Link href={viewAllLink}>
            <Button variant="outline" className="w-full">View All</Button>
          </Link>
        </div>
      )}
    </section>
  )
}
