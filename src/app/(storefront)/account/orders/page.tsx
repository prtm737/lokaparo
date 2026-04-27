'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/components/providers/AuthProvider'
import { supabase } from '@/lib/supabase'
import { formatINR } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'

export default function AccountOrdersPage() {
  const { user } = useAuth()
  const [orders, setOrders] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (user) {
      supabase.from('orders')
        .select('*, order_items(quantity, price_at_time, products(title))')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .then(({ data }) => {
          setOrders(data || [])
          setIsLoading(false)
        })
    }
  }, [user])

  if (isLoading) return <div>Loading...</div>

  return (
    <div className="space-y-8">
      <h2 className="font-serif text-2xl text-text-primary border-b border-neutral-divider pb-4">Order History</h2>
      
      {orders.length === 0 ? (
        <div className="bg-card-bg p-12 text-center rounded-sm border border-neutral-divider">
          <p className="font-sans text-[15px] text-text-secondary mb-4">You haven't placed any orders yet.</p>
          <Link href="/collections" className="text-gamusa-red hover:underline font-sans text-[14px]">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order.id} className="bg-card-bg p-6 rounded-sm border border-neutral-divider">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6 border-b border-neutral-divider pb-4">
                <div>
                  <div className="font-sans font-medium text-[15px] text-text-primary mb-1">
                    Order #{order.order_number}
                  </div>
                  <div className="font-sans text-[13px] text-text-secondary">
                    {new Date(order.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={order.status === 'delivered' ? 'muga' : 'default'}>
                    {order.status.replace('_', ' ')}
                  </Badge>
                  <div className="font-sans font-medium text-[16px] text-text-primary">
                    {formatINR(order.total_amount)}
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                {order.order_items.map((item: any) => (
                  <div key={item.id} className="flex justify-between font-sans text-[14px]">
                    <span className="text-text-secondary">{item.quantity}x {item.products?.title || 'Product'}</span>
                    <span className="text-text-primary">{formatINR(item.price_at_time * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
