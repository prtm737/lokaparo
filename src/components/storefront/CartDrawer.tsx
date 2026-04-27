'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { CartItem } from '@/components/providers/CartProvider'
import { formatINR } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

export function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, removeItem, updateQuantity, subtotal } = useCart()

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isCartOpen])

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-text-primary/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-page-bg shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-neutral-divider">
              <h2 className="font-serif text-2xl text-text-primary flex items-center gap-2">
                <ShoppingBag size={24} />
                Your Cart
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 -mr-2 text-text-secondary hover:text-gamusa-red transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-24 h-24 rounded-full bg-page-secondary flex items-center justify-center">
                    <ShoppingBag size={40} className="text-muga-gold" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-text-primary mb-2">Your cart is empty</h3>
                    <p className="font-sans text-text-secondary">Let's fix that.</p>
                  </div>
                  <Button onClick={() => setIsCartOpen(false)} variant="primary">
                    Explore Collections
                  </Button>
                </div>
              ) : (
                <motion.ul 
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.06 } }
                  }}
                  className="space-y-6"
                >
                  <AnimatePresence>
                    {items.map((item) => (
                      <CartItemRow key={item.id} item={item} />
                    ))}
                  </AnimatePresence>
                </motion.ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-neutral-divider p-6 bg-card-bg">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-sans text-text-secondary">Subtotal</span>
                  <span className="font-sans font-medium text-lg text-text-primary">{formatINR(subtotal)}</span>
                </div>
                <p className="font-sans text-[13px] text-text-secondary mb-4 text-center">
                  Shipping and taxes calculated at checkout.
                </p>
                <Link href="/checkout" onClick={() => setIsCartOpen(false)}>
                  <Button variant="primary" className="w-full">
                    Proceed to Checkout
                  </Button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function CartItemRow({ item }: { item: CartItem }) {
  const { removeItem, updateQuantity } = useCart()

  return (
    <motion.li
      layout
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
      exit={{ opacity: 0, height: 0, x: 40, marginTop: 0, marginBottom: 0, overflow: 'hidden' }}
      transition={{ duration: 0.3 }}
      className="flex gap-4"
    >
      <div className="relative w-24 aspect-[3/4] bg-neutral-skeleton rounded-sm overflow-hidden shrink-0">
        <Image 
          src={item.image_url} 
          alt={item.title} 
          fill 
          className="object-cover" 
          sizes="96px"
          unoptimized={item.image_url?.startsWith('http')} 
        />
      </div>
      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-1">
          <Link href={`/products/${item.product_id}`} className="font-serif text-lg text-text-primary hover:text-gamusa-red transition-colors line-clamp-2 pr-4">
            {item.title}
          </Link>
          <button onClick={() => removeItem(item.id)} className="text-text-secondary hover:text-gamusa-red p-1 -mr-1 shrink-0">
            <X size={16} />
          </button>
        </div>
        
        {item.variant_info && (
          <p className="font-sans text-[13px] text-text-secondary mb-1">
            {Object.values(item.variant_info).join(' / ')}
          </p>
        )}
        
        {item.material && (
          <p className="font-sans text-[12px] text-muga-gold-deep flex items-center gap-1 mb-2">
            🪡 {item.material}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center border border-neutral-border-default rounded-sm">
            <button 
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="p-2 text-text-secondary hover:text-gamusa-red hover:bg-page-secondary transition-colors"
            >
              <Minus size={14} />
            </button>
            <span className="w-8 text-center font-sans text-[14px] text-text-primary">
              {item.quantity}
            </span>
            <button 
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="p-2 text-text-secondary hover:text-gamusa-red hover:bg-page-secondary transition-colors"
            >
              <Plus size={14} />
            </button>
          </div>
          <span className="font-sans font-medium text-text-primary">
            {formatINR(item.price * item.quantity)}
          </span>
        </div>
      </div>
    </motion.li>
  )
}
