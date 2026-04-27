'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { formatINR } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, itemCount } = useCart()

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-32 text-center">
        <h1 className="heading-hero text-text-primary mb-6">Your Cart is Empty</h1>
        <p className="font-sans text-[16px] text-text-secondary mb-12">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link href="/collections">
          <Button variant="primary" size="lg">Explore Collections</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-[1440px] mx-auto w-full px-6 md:px-16 py-12 md:py-24">
      <h1 className="heading-section text-text-primary mb-12">Your Cart ({itemCount})</h1>
      
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        {/* Cart Items */}
        <div className="w-full lg:w-2/3">
          <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-neutral-divider mb-8 font-sans text-[13px] uppercase tracking-widest text-text-secondary font-medium">
            <div className="col-span-6">Product</div>
            <div className="col-span-3 text-center">Quantity</div>
            <div className="col-span-3 text-right">Total</div>
          </div>
          
          <div className="space-y-8">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col md:grid md:grid-cols-12 gap-6 items-center border-b border-neutral-divider pb-8 last:border-0 last:pb-0">
                
                <div className="col-span-6 flex gap-6 w-full">
                  <Link href={`/products/${item.product_id}`} className="shrink-0">
                    <div className="w-24 aspect-[3/4] relative bg-neutral-skeleton rounded-sm overflow-hidden">
                      <Image src={item.image_url} alt={item.title} fill className="object-cover" />
                    </div>
                  </Link>
                  <div className="flex flex-col justify-center">
                    <Link href={`/products/${item.product_id}`} className="font-serif text-xl text-text-primary hover:text-gamusa-red transition-colors mb-2">
                      {item.title}
                    </Link>
                    <div className="font-sans text-[14px] text-text-secondary mb-2">
                      {formatINR(item.price)}
                    </div>
                    {item.variant_info && Object.keys(item.variant_info).length > 0 && (
                      <div className="font-sans text-[13px] text-text-secondary">
                        {Object.entries(item.variant_info).map(([k, v]) => `${k}: ${v}`).join(' | ')}
                      </div>
                    )}
                  </div>
                </div>

                <div className="col-span-3 flex items-center justify-between md:justify-center w-full md:w-auto mt-4 md:mt-0">
                  <div className="flex items-center border border-neutral-border-default rounded-sm h-12">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-4 text-text-secondary hover:text-gamusa-red hover:bg-page-secondary transition-colors h-full"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-sans text-[15px] text-text-primary">
                      {item.quantity}
                    </span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-4 text-text-secondary hover:text-gamusa-red hover:bg-page-secondary transition-colors h-full"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <div className="col-span-3 flex items-center justify-between md:justify-end w-full md:w-auto mt-4 md:mt-0">
                  <span className="font-sans font-medium text-lg text-text-primary md:hidden">Total: </span>
                  <div className="flex items-center gap-6">
                    <span className="font-sans font-medium text-lg text-text-primary">
                      {formatINR(item.price * item.quantity)}
                    </span>
                    <button onClick={() => removeItem(item.id)} className="text-text-secondary hover:text-gamusa-red transition-colors">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-1/3">
          <div className="bg-card-bg p-8 rounded-sm shadow-card border border-neutral-border-default sticky top-32">
            <h2 className="font-serif text-2xl text-text-primary mb-6 border-b border-neutral-divider pb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between font-sans text-[15px] text-text-secondary">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between font-sans text-[15px] text-text-secondary">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex justify-between font-sans text-[15px] text-text-secondary">
                <span>Taxes</span>
                <span>Calculated at checkout</span>
              </div>
            </div>

            <div className="flex justify-between font-serif text-2xl text-text-primary mb-8 border-t border-neutral-divider pt-4">
              <span>Estimated Total</span>
              <span>{formatINR(subtotal)}</span>
            </div>

            <Link href="/checkout">
              <Button variant="primary" size="lg" className="w-full">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}
