'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/components/providers/AuthProvider'
import { supabase } from '@/lib/supabase'
import { ProductCard } from '@/components/storefront/ProductCard'

export default function AccountWishlistPage() {
  const { user } = useAuth()
  const [products, setProducts] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (user) {
      supabase.from('wishlist_items')
        .select('products(*, product_images(image_url))')
        .eq('user_id', user.id)
        .then(({ data }) => {
          if (data) {
            const formatted = data.map((item: any) => ({
              ...item.products,
              image_url: item.products.product_images?.[0]?.image_url || 'https://via.placeholder.com/600x800?text=Lokaparo',
              hover_image_url: item.products.product_images?.[1]?.image_url,
            }))
            setProducts(formatted)
          }
          setIsLoading(false)
        })
    }
  }, [user])

  if (isLoading) return <div>Loading...</div>

  return (
    <div className="space-y-8">
      <h2 className="font-serif text-2xl text-text-primary border-b border-neutral-divider pb-4">My Wishlist</h2>
      
      {products.length === 0 ? (
        <div className="bg-card-bg p-12 text-center rounded-sm border border-neutral-divider">
          <p className="font-sans text-[15px] text-text-secondary mb-4">Your wishlist is currently empty.</p>
          <Link href="/collections" className="text-gamusa-red hover:underline font-sans text-[14px]">Explore Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
