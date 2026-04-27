'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Filter, ChevronDown, X } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { ProductCard } from '@/components/storefront/ProductCard'
import { Button } from '@/components/ui/Button'
import { Accordion, AccordionItem } from '@/components/ui/Accordion'

interface ProductListingProps {
  initialProducts: any[]
  categoryId?: string
  searchQuery?: string
}

export function ProductListing({ initialProducts, categoryId, searchQuery }: ProductListingProps) {
  const [products, setProducts] = useState(initialProducts)
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const [sortBy, setSortBy] = useState('newest')
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(initialProducts.length >= 12)
  const [isLoading, setIsLoading] = useState(false)
  
  const observerTarget = useRef(null)

  const fetchProducts = useCallback(async (isLoadMore = false) => {
    setIsLoading(true)
    const currentPage = isLoadMore ? page + 1 : 1
    const limit = 12
    const from = (currentPage - 1) * limit
    const to = from + limit - 1

    let query = supabase.from('products').select(`*, product_images(image_url)`).eq('status', 'active')

    if (categoryId) {
      query = query.eq('category_id', categoryId)
    }

    if (selectedMaterials.length > 0) {
      query = query.contains('tags', selectedMaterials)
    }

    // Sort
    if (sortBy === 'price_asc') query = query.order('price', { ascending: true })
    else if (sortBy === 'price_desc') query = query.order('price', { ascending: false })
    else query = query.order('created_at', { ascending: false }) // newest

    const { data } = await query.range(from, to)

    if (data) {
      const formatted = data.map(p => ({
        ...p,
        image_url: p.product_images?.[0]?.image_url || 'https://via.placeholder.com/600x800?text=Lokaparo',
        hover_image_url: p.product_images?.[1]?.image_url,
        badges: p.tags?.filter((t: string) => ['new', 'best-seller', 'handcrafted'].includes(t)) || []
      }))

      if (isLoadMore) {
        setProducts(prev => [...prev, ...formatted])
        setPage(currentPage)
      } else {
        setProducts(formatted)
        setPage(1)
      }
      setHasMore(data.length === limit)
    }
    setIsLoading(false)
  }, [categoryId, sortBy, selectedMaterials, page])

  useEffect(() => {
    const isInitialRender = products === initialProducts && sortBy === 'newest' && selectedMaterials.length === 0
    if (!isInitialRender) {
      fetchProducts(false)
    }
  }, [sortBy, selectedMaterials])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          fetchProducts(true)
        }
      },
      { threshold: 1.0 }
    )

    if (observerTarget.current) observer.observe(observerTarget.current)
    return () => observer.disconnect()
  }, [hasMore, isLoading, fetchProducts])

  const toggleMaterial = (mat: string) => {
    setSelectedMaterials(prev => 
      prev.includes(mat) ? prev.filter(m => m !== mat) : [...prev, mat]
    )
  }

  return (
    <div className="flex flex-col md:flex-row gap-8 py-12 px-6 md:px-16 max-w-[1440px] mx-auto w-full">
      
      {/* Mobile Filter Toggle */}
      <div className="md:hidden flex justify-between items-center w-full mb-4">
        <button 
          onClick={() => setIsFiltersOpen(true)}
          className="flex items-center gap-2 font-sans font-medium uppercase tracking-widest text-[13px]"
        >
          <Filter size={16} /> Filters
        </button>
        <select 
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-transparent font-sans font-medium uppercase tracking-widest text-[13px] border-none focus:ring-0"
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {/* Sidebar Filters */}
      <div className={`
        fixed inset-0 z-50 bg-page-bg md:bg-transparent md:static md:w-64 md:shrink-0 md:block
        ${isFiltersOpen ? 'block' : 'hidden'}
      `}>
        <div className="flex justify-between items-center p-6 border-b border-neutral-divider md:hidden">
          <span className="font-serif text-xl">Filters</span>
          <button onClick={() => setIsFiltersOpen(false)}><X /></button>
        </div>
        
        <div className="p-6 md:p-0 h-full overflow-y-auto md:overflow-visible">
          <div className="hidden md:block mb-8">
            <h3 className="font-sans font-medium uppercase tracking-widest text-[13px] mb-4">Sort By</h3>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Newest Arrivals', value: 'newest' },
                { label: 'Price: Low to High', value: 'price_asc' },
                { label: 'Price: High to Low', value: 'price_desc' },
              ].map(opt => (
                <label key={opt.value} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="sort" 
                    checked={sortBy === opt.value}
                    onChange={() => setSortBy(opt.value)}
                    className="text-gamusa-red focus:ring-gamusa-red"
                  />
                  <span className="font-sans text-[15px] text-text-secondary group-hover:text-gamusa-red transition-colors">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>



          <div className="mt-8 md:hidden">
            <Button variant="primary" className="w-full" onClick={() => setIsFiltersOpen(false)}>
              Apply Filters
            </Button>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="flex-1">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, i) => (
            <motion.div
              key={`${product.id}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
        
        {products.length === 0 && !isLoading && (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-text-secondary">No products found matching your criteria.</p>
            <Button variant="outline" className="mt-6" onClick={() => { setSelectedMaterials([]); setSortBy('newest'); }}>
              Clear Filters
            </Button>
          </div>
        )}

        {/* Infinite Scroll Anchor */}
        <div ref={observerTarget} className="w-full h-24 flex items-center justify-center mt-8">
          {isLoading && (
            <div className="w-8 h-8 rounded-full border-2 border-gamusa-red border-t-transparent animate-spin" />
          )}
        </div>
      </div>
    </div>
  )
}
