'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { ProductCard } from '@/components/storefront/ProductCard'
import { Heart, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function WishlistPage() {
  const [products, setProducts] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchWishlist = async () => {
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
      if (favorites.length === 0) {
        setProducts([])
        setIsLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('products')
        .select(`*, product_images(image_url)`)
        .in('id', favorites)
        .eq('status', 'active')

      if (data) {
        const formatted = data.map(p => ({
          ...p,
          image_url: p.product_images?.[0]?.image_url || 'https://via.placeholder.com/600x800?text=Lokaparo',
          hover_image_url: p.product_images?.[1]?.image_url,
          badges: p.tags?.filter((t: string) => ['new', 'best-seller', 'handcrafted'].includes(t)) || []
        }))
        setProducts(formatted)
      }
      setIsLoading(false)
    }

    fetchWishlist()
    
    // Listen for storage changes and custom events
    window.addEventListener('storage', fetchWishlist)
    window.addEventListener('wishlist-updated', fetchWishlist)
    return () => {
      window.removeEventListener('storage', fetchWishlist)
      window.removeEventListener('wishlist-updated', fetchWishlist)
    }
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gamusa-red"></div>
      </div>
    )
  }

  return (
    <div className="max-w-[1440px] mx-auto w-full px-6 md:px-16 py-12 md:py-24">
      <div className="flex flex-col items-center text-center mb-16">
        <Heart size={40} className="text-gamusa-red mb-4" />
        <h1 className="heading-section text-text-primary mb-4">My Wishlist</h1>
        <p className="font-sans text-text-secondary max-w-md">
          Keep track of the pieces you love. They'll be waiting for you here.
        </p>
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-neutral-divider rounded-sm">
          <ShoppingBag size={48} className="text-neutral-divider mb-6" />
          <p className="font-sans text-text-secondary mb-8">Your wishlist is empty.</p>
          <Link href="/collections">
            <Button variant="primary">Start Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
