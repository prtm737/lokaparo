'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { ProductListing } from '@/components/storefront/ProductListing'
import { SafeImage } from '@/components/ui/SafeImage'
import { motion } from 'framer-motion'

export default function ClothingPage() {
  const [category, setCategory] = useState<any>(null)
  const [products, setProducts] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      const { data: cat } = await supabase
        .from('categories')
        .select('*')
        .eq('slug', 'clothing')
        .single()
      
      setCategory(cat)

      if (cat) {
        const { data: prods } = await supabase
          .from('products')
          .select(`*, product_images(image_url)`)
          .eq('status', 'active')
          .eq('category_id', cat.id)
          .order('created_at', { ascending: false })
        
        setProducts((prods || []).map(p => ({
          ...p,
          image_url: p.product_images?.[0]?.image_url || '/clothing.png',
          hover_image_url: p.product_images?.[1]?.image_url,
          badges: p.tags?.filter((t: string) => ['new', 'best-seller', 'handcrafted'].includes(t)) || []
        })))
      }
      setIsLoading(false)
    }
    fetchData()
  }, [])

  if (isLoading) return <div className="min-h-screen flex items-center justify-center bg-page-bg">
    <div className="w-12 h-12 border-4 border-muga-gold border-t-transparent rounded-full animate-spin"></div>
  </div>

  return (
    <div className="bg-page-bg">
      {/* Premium Hero Section */}
      <section className="relative h-[65vh] min-h-[550px] w-full overflow-hidden flex items-center justify-center">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <SafeImage 
            src={category?.image_url || 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&q=80&w=2000'} 
            alt="Clothing Collection"
            fill
            className="object-cover brightness-75"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-page-bg" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="font-sans text-[12px] uppercase tracking-[0.4em] text-white/90 mb-4 block font-bold">
              Heritage Textiles
            </span>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-white mb-6 tracking-tight leading-[0.9]">
              Assamese <span className="text-muga-gold italic">Clothing</span>
            </h1>
            <p className="font-sans text-[18px] text-white/90 max-w-2xl mx-auto leading-relaxed font-light">
              Experience the elegance of Muga, Pat, and Eri silk, woven with centuries of tradition into modern silhouettes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Product Grid Section */}
      <div className="py-12">
        <ProductListing initialProducts={products} categoryId={category?.id} />
      </div>
    </div>
  )
}
