'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { formatINR } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

function OrderDetails() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId')
  const [order, setOrder] = useState<any>(null)

  useEffect(() => {
    if (orderId) {
      supabase.from('orders').select('*, order_items(*, products(title, product_images(image_url)))').eq('id', orderId).single()
        .then(({ data }) => setOrder(data))
    }
  }, [orderId])

  if (!order) return <div className="py-32 text-center">Loading...</div>

  return (
    <div className="max-w-3xl mx-auto px-6 py-24 text-center">
      <CheckCircle className="w-16 h-16 text-gamusa-red mx-auto mb-6" />
      <h1 className="heading-hero text-text-primary mb-4">Thank you for your purchase!</h1>
      <p className="font-sans text-[16px] text-text-secondary mb-12">
        Your order #{order.order_number} has been confirmed. You will receive an email confirmation shortly at {order.email}.
      </p>

      <div className="bg-page-secondary p-8 rounded-sm border border-neutral-divider text-left mb-12">
        <h2 className="font-serif text-2xl text-text-primary mb-6 border-b border-neutral-divider pb-4">Order Summary</h2>
        <div className="space-y-4 mb-6 border-b border-neutral-divider pb-6">
          {order.order_items?.map((item: any) => (
            <div key={item.id} className="flex justify-between font-sans text-[15px]">
              <span className="text-text-secondary">{item.quantity}x {item.title || 'Product'}</span>
              <span className="text-text-primary">{formatINR(item.unit_price * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between font-sans font-medium text-lg text-text-primary">
          <span>Total Paid</span>
          <span>{formatINR(order.total)}</span>
        </div>
      </div>

      <Link href="/collections">
        <Button variant="primary" size="lg">Continue Shopping</Button>
      </Link>
    </div>
  )
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="py-32 text-center">Loading...</div>}>
      <OrderDetails />
    </Suspense>
  )
}
