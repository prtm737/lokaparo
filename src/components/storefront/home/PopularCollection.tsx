'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ProductCard } from '../ProductCard'
import Link from 'next/link'

interface Category {
  id: string
  name: string
  slug: string
}

interface Product {
  slug: string
  title: string
  price: number
  sale_price?: number
  image_url: string
  hover_image_url?: string
  badges?: any[]
  category_id?: string
}

export function PopularCollection({ 
  categories, 
  products 
}: { 
  categories: Category[]
  products: Product[]
}) {
  const [activeTab, setActiveTab] = useState(categories[0]?.id || 'all')

  const filteredProducts = activeTab === 'all' 
    ? products 
    : products.filter(p => p.category_id === activeTab)

  const tabs = [{ id: 'all', name: 'All' }, ...categories]

  return (
    <section className="py-32 bg-[#FDFCFB]">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="heading-section text-text-primary mb-4">Popular Collection</h2>
            <p className="text-text-secondary">Handpicked favorites from our master weavers.</p>
          </div>
          
          <div className="flex flex-wrap gap-4 overflow-x-auto pb-2 hide-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-8 py-3 rounded-full font-sans text-sm font-medium tracking-widest uppercase transition-all duration-300 border",
                  activeTab === tab.id 
                    ? "bg-text-primary text-white border-text-primary shadow-xl" 
                    : "bg-white text-text-secondary border-neutral-border-default hover:border-muga-gold"
                )}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.slice(0, 8).map((product) => (
              <motion.div
                key={product.slug}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-20 text-center">
           <Link href="/collections" className="group inline-flex flex-col items-center gap-2">
              <span className="font-sans text-[13px] font-bold uppercase tracking-[0.3em] text-text-primary">View All Products</span>
              <div className="w-24 h-[2px] bg-muga-gold group-hover:w-40 transition-all duration-500" />
           </Link>
        </div>
      </div>
    </section>
  )
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ')
}
