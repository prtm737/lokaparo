'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { SafeImage } from '@/components/ui/SafeImage'
import { formatINR, cn } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useCart } from '@/hooks/useCart'
import { FavoriteButton } from './FavoriteButton'
import { ShoppingBag, Eye } from 'lucide-react'

interface ProductCardProps {
  product: {
    slug: string
    title: string
    price: number
    sale_price?: number
    image_url: string
    hover_image_url?: string
    badges?: Array<'gamusa' | 'muga' | 'handcrafted' | 'new' | 'best-seller'>
  }
  aspectRatio?: 'portrait' | 'square'
}

export function ProductCard({ product, aspectRatio = 'portrait' }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const { addItem } = useCart()

  const handleQuickAdd = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsAdding(true)
    
    // Simulate slight delay for feedback
    await new Promise(res => setTimeout(res, 500))
    
    addItem({
      id: product.slug, 
      product_id: product.slug,
      title: product.title,
      price: product.sale_price || product.price,
      quantity: 1,
      image_url: product.image_url
    })
    setIsAdding(false)
  }

  return (
    <div 
      className="group relative flex flex-col gap-4 bg-white rounded-[24px] p-2 pb-6 border border-neutral-border-default hover:shadow-2xl transition-all duration-700 hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="block relative overflow-hidden rounded-[20px] bg-neutral-skeleton">
        <Link href={`/products/${product.slug}`} className="block relative overflow-hidden">
          <div className={cn(
            "relative w-full",
            aspectRatio === 'portrait' ? 'aspect-[4/5]' : 'aspect-square'
          )}>
            {/* Main Image */}
            <motion.div
              initial={false}
              animate={{ scale: isHovered ? 1.06 : 1 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0"
            >
              <SafeImage
                src={product.image_url}
                alt={product.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                fallbackSrc="/jewelry.png"
              />
            </motion.div>

            {/* Hover Image */}
            <AnimatePresence>
              {isHovered && product.hover_image_url && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <SafeImage
                    src={product.hover_image_url}
                    alt={`${product.title} lifestyle`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    fallbackSrc="/clothing.png"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </Link>

        {/* Badges */}
        {product.badges && product.badges.length > 0 && (
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.badges.map(badge => {
              let color = 'bg-white/90 text-text-primary'
              if (badge === 'new') color = 'bg-gamusa-red text-white'
              if (badge === 'best-seller') color = 'bg-muga-gold text-white'
              
              return (
                <span key={badge} className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm backdrop-blur-md", color)}>
                  {badge.replace('-', ' ')}
                </span>
              )
            })}
          </div>
        )}

        {/* Favorite Button */}
        <div className="absolute top-4 right-4 z-20">
          <FavoriteButton productId={(product as any).id || product.slug} />
        </div>

        {/* Quick Actions */}
        <div className="absolute inset-x-4 bottom-4 flex gap-2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
           <Button 
              variant="primary" 
              className="flex-1 rounded-xl shadow-xl h-12 bg-white text-text-primary hover:bg-muga-gold hover:text-white transition-colors"
              isLoading={isAdding}
              onClick={handleQuickAdd}
            >
              <ShoppingBag size={18} className="mr-2" />
              Add to Bag
            </Button>
            <Link href={`/products/${product.slug}`} className="w-12 h-12 rounded-xl bg-white text-text-primary flex items-center justify-center shadow-xl hover:bg-muga-gold hover:text-white transition-colors">
              <Eye size={20} />
            </Link>
        </div>
      </div>

      <div className="flex flex-col px-4 pt-2">
        <div className="flex items-start justify-between gap-4 mb-2">
           <Link href={`/products/${product.slug}`}>
            <h3 className="font-serif text-xl text-text-primary leading-tight group-hover:text-muga-gold transition-colors line-clamp-1">
              {product.title}
            </h3>
          </Link>
          <div className="flex flex-col items-end shrink-0">
            {product.sale_price ? (
              <>
                <span className="font-sans text-[17px] font-bold text-gamusa-red">
                  {formatINR(product.sale_price)}
                </span>
                <span className="font-sans text-[13px] text-text-secondary line-through">
                  {formatINR(product.price)}
                </span>
              </>
            ) : (
              <span className="font-sans text-[17px] font-bold text-text-primary">
                {formatINR(product.price)}
              </span>
            )}
          </div>
        </div>
        <p className="text-[12px] text-text-secondary uppercase tracking-[0.15em] font-medium">Handcrafted Heritage</p>
      </div>
    </div>
  )
}
