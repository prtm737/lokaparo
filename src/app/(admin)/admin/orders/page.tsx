'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, Eye } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { formatINR } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')

  const fetchOrders = async () => {
    setIsLoading(true)
    let query = supabase.from('orders')
      .select('*, profiles(full_name)')
      .order('created_at', { ascending: false })
    
    if (search) {
      query = query.ilike('order_number', `%${search}%`)
    }

    const { data } = await query
    setOrders(data || [])
    setIsLoading(false)
  }

  useEffect(() => {
    fetchOrders()
  }, [search])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="font-serif text-3xl text-text-primary">Orders</h1>
      </div>

      <div className="bg-card-bg border border-neutral-divider rounded-sm overflow-hidden">
        <div className="p-4 border-b border-neutral-divider flex gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search by order number..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-neutral-border-default rounded-sm font-sans text-[14px] focus:outline-none focus:border-gamusa-red bg-page-bg"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans">
            <thead className="bg-page-secondary text-[12px] uppercase tracking-widest text-text-secondary">
              <tr>
                <th className="px-6 py-4 font-medium">Order</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Payment</th>
                <th className="px-6 py-4 font-medium">Fulfillment</th>
                <th className="px-6 py-4 font-medium">Total</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-divider text-[14px] text-text-primary">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-text-secondary">Loading...</td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-text-secondary">No orders found.</td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-page-bg/50 transition-colors">
                    <td className="px-6 py-4 font-medium">
                      #{order.order_number}
                    </td>
                    <td className="px-6 py-4 text-text-secondary">
                      {new Date(order.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </td>
                    <td className="px-6 py-4">
                      {order.profiles?.full_name || order.contact_email || 'Guest'}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={order.payment_status === 'paid' ? 'muga' : 'default'} className="text-[11px]">
                        {order.payment_status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={
                        order.fulfillment_status === 'delivered' ? 'muga' : 
                        (order.fulfillment_status === 'shipped' ? 'default' : 'default')
                      } className="text-[11px]">
                        {order.fulfillment_status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 font-medium">
                      {formatINR(order.total_amount)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/admin/orders/${order.id}`}>
                        <button className="p-2 text-text-secondary hover:text-muga-gold transition-colors">
                          <Eye size={16} />
                        </button>
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
