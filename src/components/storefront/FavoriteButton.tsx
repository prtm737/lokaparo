'use client'

import { useState, useEffect } from 'react'
import { Heart } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/components/providers/AuthProvider'
import { supabase } from '@/lib/supabase'
import { useToast } from '@/components/ui/Toast'

export function FavoriteButton({ productId, className }: { productId: string, className?: string }) {
  const { user } = useAuth()
  const { addToast } = useToast()
  const [isFavorite, setIsFavorite] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const checkFavorite = async () => {
      // Check local storage first
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
      const isLocalFav = favorites.includes(productId)
      setIsFavorite(isLocalFav)

      // If logged in, check DB and sync
      if (user) {
        const { data, error } = await supabase
          .from('wishlist')
          .select('*')
          .eq('user_id', user.id)
          .eq('product_id', productId)
          .single()

        if (data && !isLocalFav) {
          // Sync DB to local
          const newFavorites = [...favorites, productId]
          localStorage.setItem('favorites', JSON.stringify(newFavorites))
          setIsFavorite(true)
        } else if (!data && isLocalFav) {
          // Sync local to DB
          await supabase.from('wishlist').insert({ user_id: user.id, product_id: productId })
        }
      }
    }

    checkFavorite()
  }, [productId, user])

  const toggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (isLoading) return
    setIsLoading(true)

    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    let newFavorites
    
    try {
      if (isFavorite) {
        newFavorites = favorites.filter((id: string) => id !== productId)
        if (user) {
          await supabase.from('wishlist').delete().eq('user_id', user.id).eq('product_id', productId)
        }
      } else {
        newFavorites = [...favorites, productId]
        if (user) {
          await supabase.from('wishlist').insert({ user_id: user.id, product_id: productId })
        }
      }
      
      localStorage.setItem('favorites', JSON.stringify(newFavorites))
      setIsFavorite(!isFavorite)
      
      // Trigger a custom event for same-tab synchronization
      window.dispatchEvent(new Event('wishlist-updated'))
      
    } catch (error: any) {
      console.error('Wishlist error:', error)
      // Fallback to local only if DB fails
      if (!user) {
        localStorage.setItem('favorites', JSON.stringify(newFavorites))
        setIsFavorite(!isFavorite)
      } else {
        addToast({ title: 'Error', message: 'Could not sync wishlist.', type: 'error' })
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button 
      onClick={toggleFavorite}
      disabled={isLoading}
      className={cn(
        "p-2 rounded-full bg-white/80 backdrop-blur-sm border border-neutral-divider shadow-sm hover:scale-110 transition-all disabled:opacity-50",
        className
      )}
    >
      <Heart 
        size={18} 
        className={cn(
          "transition-colors",
          isFavorite ? "fill-gamusa-red text-gamusa-red" : "text-text-secondary"
        )} 
      />
    </button>
  )
}

