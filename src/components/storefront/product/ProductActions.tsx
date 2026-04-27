'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Info, Minus, Plus, Heart, Truck, ShieldCheck, Clock, Store } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { formatINR } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { FavoriteButton } from '../FavoriteButton'
import { useRouter } from 'next/navigation'
import { SafeImage } from '@/components/ui/SafeImage'

interface ProductVariant {
  id: string
  sku: string
  options: Record<string, string>
  price_adjustment: number
  stock_quantity: number
}

interface Product {
  id: string
  title: string
  price: number
  sale_price?: number
  image_url: string
  variants: ProductVariant[]
  options_schema?: Record<string, string[]>
  stock_quantity: number
}

export function ProductActions({ product }: { product: Product }) {
  const { addItem } = useCart()
  const router = useRouter()
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  const [quantity, setQuantity] = useState(1)
  const [isAdding, setIsAdding] = useState(false)
  const [isBuyingNow, setIsBuyingNow] = useState(false)

  const hasVariants = product.options_schema && Object.keys(product.options_schema).length > 0

  const matchingVariant = hasVariants ? product.variants.find(v => {
    return Object.entries(selectedOptions).every(([key, val]) => v.options[key] === val)
  }) : null

  if (hasVariants && Object.keys(selectedOptions).length === 0) {
    const firstAvailable = product.variants.find(v => v.stock_quantity > 0)
    if (firstAvailable) {
      setSelectedOptions(firstAvailable.options)
    }
  }

  const isAllOptionsSelected = hasVariants ? Object.keys(product.options_schema!).every(k => selectedOptions[k]) : true
  const stock = hasVariants ? (matchingVariant?.stock_quantity || 0) : product.stock_quantity
  const isOutOfStock = isAllOptionsSelected && stock <= 0
  const showLowStock = isAllOptionsSelected && stock > 0 && stock <= 5
  
  const currentPrice = (product.sale_price || product.price) + (matchingVariant?.price_adjustment || 0)

  const handleAddToCart = async (redirect = false) => {
    if (!isAllOptionsSelected) return
    if (redirect) setIsBuyingNow(true)
    else setIsAdding(true)
    
    await new Promise(res => setTimeout(res, 400))
    
    addItem({
      id: matchingVariant ? matchingVariant.id : product.id,
      product_id: product.id,
      variant_id: matchingVariant?.id,
      title: product.title,
      price: currentPrice,
      quantity: quantity,
      image_url: product.image_url,
      variant_info: selectedOptions
    })

    if (redirect) {
      router.push('/checkout')
    } else {
      setIsAdding(false)
    }
  }

  return (
    <div className="flex flex-col gap-8">
      {hasVariants && (
        <div className="space-y-6">
          {Object.entries(product.options_schema!).map(([optionName, optionValues]) => (
            <div key={optionName}>
              <div className="flex justify-between items-center mb-3">
                <span className="font-sans font-medium uppercase tracking-widest text-[12px] text-text-secondary">
                  {optionName}
                </span>
                <span className="font-sans text-[13px] text-text-primary">
                  {selectedOptions[optionName] || 'Select'}
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {optionValues.map(val => {
                  const isSelected = selectedOptions[optionName] === val
                  return (
                    <button
                      key={val}
                      onClick={() => setSelectedOptions(prev => ({ ...prev, [optionName]: val }))}
                      className={`
                        min-w-[48px] px-6 h-11 flex items-center justify-center font-sans text-[13px] font-medium transition-all border rounded-full
                        ${isSelected 
                          ? 'border-text-primary text-white bg-text-primary' 
                          : 'border-neutral-border-default text-text-primary hover:border-text-secondary'}
                      `}
                    >
                      {val}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {showLowStock && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="flex items-center gap-2 text-gamusa-red bg-gamusa-red/5 p-3 rounded-sm"
        >
          <Info size={16} />
          <span className="font-sans text-[13px] font-medium">
            Only {stock} left in stock. Order soon.
          </span>
        </motion.div>
      )}

      {/* Actions */}
      <div className="space-y-4">
        {/* Quantity */}
        <div className="flex flex-col gap-3">
          <span className="font-sans font-medium uppercase tracking-widest text-[12px] text-text-secondary">Quantity</span>
          <div className="flex items-center w-32 h-12 border border-neutral-border-default rounded-sm overflow-hidden">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="flex-1 flex items-center justify-center hover:bg-neutral-divider transition-colors"
            >
              <Minus size={16} />
            </button>
            <div className="flex-1 flex items-center justify-center font-sans font-medium">{quantity}</div>
            <button 
              onClick={() => setQuantity(quantity + 1)}
              className="flex-1 flex items-center justify-center hover:bg-neutral-divider transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* Badges Grid from Reference */}
        <div className="grid grid-cols-3 gap-2 py-6">
          <div className="bg-page-secondary p-4 flex flex-col items-center text-center gap-2 rounded-sm border border-neutral-divider/30">
            <Store size={20} className="text-text-primary" strokeWidth={1.5} />
            <span className="text-[10px] font-bold uppercase tracking-tight leading-tight">Store Pickup Available</span>
          </div>
          <div className="bg-page-secondary p-4 flex flex-col items-center text-center gap-2 rounded-sm border border-neutral-divider/30">
            <Truck size={20} className="text-text-primary" strokeWidth={1.5} />
            <span className="text-[10px] font-bold uppercase tracking-tight leading-tight">Priority Shipping Available</span>
          </div>
          <div className="bg-page-secondary p-4 flex flex-col items-center text-center gap-2 rounded-sm border border-neutral-divider/30">
            <Clock size={20} className="text-text-primary" strokeWidth={1.5} />
            <span className="text-[10px] font-bold uppercase tracking-tight leading-tight">24 Hours Easy Return</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <div className="flex gap-4">
            <Button 
              variant="outline" 
              size="lg" 
              className="flex-1 h-14 font-bold border-text-primary text-text-primary hover:bg-text-primary hover:text-white"
              disabled={!isAllOptionsSelected || isOutOfStock}
              isLoading={isAdding}
              onClick={() => handleAddToCart(false)}
            >
              Add to cart
            </Button>
            <FavoriteButton productId={product.id} className="h-14 w-14 flex items-center justify-center rounded-sm bg-transparent border-neutral-border-default hover:bg-page-secondary" />
          </div>
          
          <Button 
            variant="primary" 
            size="lg" 
            className="w-full h-14 font-bold bg-text-primary text-white hover:bg-black"
            disabled={!isAllOptionsSelected || isOutOfStock}
            isLoading={isBuyingNow}
            onClick={() => handleAddToCart(true)}
          >
            Buy it now
          </Button>
        </div>

        <div className="flex flex-col gap-3 pt-6 border-t border-neutral-divider">
          <div className="flex items-center gap-3 text-text-secondary">
             <div className="w-1.5 h-1.5 rounded-full bg-gamusa-red" />
             <span className="font-sans text-[13px]">Pickup available at <strong>Lokaparo Heritage, Azara</strong></span>
          </div>
          <p className="text-[12px] text-text-secondary pl-4.5">Usually ready in 24 hours</p>
          <button className="text-[12px] text-text-primary underline font-medium pl-4.5 text-left">View store information</button>
        </div>
      </div>
    </div>
  )
}
