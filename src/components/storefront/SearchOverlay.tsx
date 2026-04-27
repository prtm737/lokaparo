'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Search, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import { formatINR } from '@/lib/utils'

interface SearchOverlayProps {
  isOpen: boolean
  onClose: () => void
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const trendingSearches = [
    'Muga Silk',
    'Eri Silk Shawl',
    'Gamusa',
    'Mekhela Chador',
    'Sualkuchi Weaves',
    'Bamboo Craft'
  ]

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
      setQuery('')
      setResults([])
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  useEffect(() => {
    const searchProducts = async () => {
      if (!query.trim()) {
        setResults([])
        return
      }

      setIsSearching(true)
      const { data } = await supabase
        .from('products')
        .select('*, product_images(image_url)')
        .eq('status', 'active')
        .or(`title.ilike.%${query}%,assamese_title.ilike.%${query}%,material.ilike.%${query}%`)
        .limit(5)

      if (data) {
        const formatted = data.map((item: any) => ({
          ...item,
          image_url: item.product_images?.[0]?.image_url || 'https://via.placeholder.com/300x400?text=Lokaparo'
        }))
        setResults(formatted)
      }
      setIsSearching(false)
    }

    const debounce = setTimeout(searchProducts, 300)
    return () => clearTimeout(debounce)
  }, [query])

  const handleSelectProduct = (slug: string) => {
    onClose()
    router.push(`/products/${slug}`)
  }

  const handleTrendingClick = (term: string) => {
    setQuery(term)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-page-bg/95 backdrop-blur-md flex flex-col"
        >
          {/* Header */}
          <div className="h-24 px-6 md:px-16 flex items-center justify-between border-b border-neutral-divider">
            <div className="flex-1 max-w-4xl mx-auto flex items-center gap-4">
              <Search className="text-text-secondary w-6 h-6" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search Lokaparo..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent border-none focus:outline-none font-serif text-2xl md:text-4xl text-text-primary placeholder:text-text-secondary/50"
              />
              {query && (
                <button onClick={() => setQuery('')} className="text-text-secondary hover:text-text-primary">
                  <X size={20} />
                </button>
              )}
            </div>
            <button onClick={onClose} className="text-text-primary hover:text-gamusa-red transition-colors ml-4">
              <X size={32} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto py-12 px-6 md:px-16">
            <div className="max-w-4xl mx-auto w-full">
              
              {!query ? (
                <div>
                  <h3 className="font-sans text-[13px] uppercase tracking-widest text-text-secondary mb-6">Trending Searches</h3>
                  <div className="flex flex-wrap gap-3">
                    {trendingSearches.map((term) => (
                      <button
                        key={term}
                        onClick={() => handleTrendingClick(term)}
                        className="px-4 py-2 rounded-full border border-neutral-divider font-sans text-[14px] text-text-primary hover:border-muga-gold hover:text-muga-gold transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-8 border-b border-neutral-divider pb-4">
                    <h3 className="font-sans text-[13px] uppercase tracking-widest text-text-secondary">
                      {isSearching ? 'Searching...' : `Results for "${query}"`}
                    </h3>
                    {!isSearching && results.length > 0 && (
                      <button 
                        onClick={() => { onClose(); router.push(`/collections?search=${encodeURIComponent(query)}`); }}
                        className="font-sans text-[13px] uppercase tracking-widest text-gamusa-red hover:underline"
                      >
                        View All
                      </button>
                    )}
                  </div>

                  {results.length === 0 && !isSearching ? (
                    <div className="text-center py-12">
                      <p className="font-sans text-[16px] text-text-secondary">No products found matching your search.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                      {results.map((product) => (
                        <div 
                          key={product.id} 
                          className="group cursor-pointer"
                          onClick={() => handleSelectProduct(product.slug)}
                        >
                          <div className="aspect-[3/4] relative overflow-hidden bg-neutral-skeleton mb-4">
                            <Image 
                              src={product.image_url} 
                              alt={product.title} 
                              fill 
                              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                            />
                          </div>
                          <h4 className="font-sans font-medium text-[14px] text-text-primary mb-1 line-clamp-1">{product.title}</h4>
                          <p className="font-sans text-[13px] text-text-secondary">{formatINR(product.price)}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
