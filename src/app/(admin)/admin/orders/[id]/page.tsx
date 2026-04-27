'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, PackageCheck, Truck, CheckCircle, Clock } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { formatINR } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

export default function AdminOrderDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { addToast } = useToast()
  
  const [order, setOrder] = useState<any>(null)
  const [timeline, setTimeline] = useState<any[]>([])
  const [status, setStatus] = useState('')
  const [note, setNote] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  
  const fetchOrder = async () => {
    const { data: orderData } = await supabase.from('orders')
      .select('*, order_items(*, products(title, sku)), profiles(full_name, email, phone)')
      .eq('id', params.id).single()
      
    if (orderData) {
      setOrder(orderData)
      setStatus(orderData.fulfillment_status)
    }

    const { data: timelineData } = await supabase.from('order_timeline')
      .select('*, profiles(full_name)')
      .eq('order_id', params.id)
      .order('created_at', { ascending: false })
      
    setTimeline(timelineData || [])
  }

  useEffect(() => {
    fetchOrder()
  }, [params.id])

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    
    const { error: orderError } = await supabase.from('orders')
      .update({ fulfillment_status: status })
      .eq('id', params.id)

    if (orderError) {
      addToast({ title: 'Error', message: orderError.message, type: 'error' })
      setIsSaving(false)
      return
    }

    await supabase.from('order_timeline').insert({
      order_id: params.id,
      status: status,
      note: note,
      created_by: (await supabase.auth.getUser()).data.user?.id
    })

    setNote('')
    addToast({ title: 'Success', message: 'Order status updated.', type: 'success' })
    fetchOrder()
    setIsSaving(false)
  }

  if (!order) return <div className="p-8">Loading...</div>

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href="/admin/orders" className="p-2 border border-neutral-divider rounded-sm text-text-secondary hover:text-text-primary hover:bg-card-bg transition-colors">
            <ArrowLeft size={16} />
          </Link>
          <h1 className="font-serif text-3xl text-text-primary">Order #{order.order_number}</h1>
          <Badge variant={order.payment_status === 'paid' ? 'muga' : 'default'}>{order.payment_status}</Badge>
          <Badge variant="gamusa">{order.fulfillment_status}</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Order Items */}
          <div className="bg-card-bg border border-neutral-divider rounded-sm">
            <div className="p-4 border-b border-neutral-divider font-sans font-medium text-[15px] text-text-primary">
              Order Items
            </div>
            <div className="p-4 space-y-4">
              {order.order_items.map((item: any) => (
                <div key={item.id} className="flex justify-between items-start pb-4 border-b border-neutral-divider last:border-0 last:pb-0">
                  <div>
                    <p className="font-sans font-medium text-[14px] text-text-primary">{item.products?.title || 'Product'}</p>
                    <p className="font-sans text-[12px] text-text-secondary mt-1">
                      {item.products?.sku} • {item.variant_info ? Object.values(item.variant_info).join(', ') : ''}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-sans text-[14px] text-text-primary">{formatINR(item.price_at_time)} × {item.quantity}</p>
                    <p className="font-sans font-medium text-[15px] text-text-primary mt-1">{formatINR(item.price_at_time * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-4 bg-page-bg border-t border-neutral-divider space-y-2 font-sans text-[14px]">
              <div className="flex justify-between text-text-secondary">
                <span>Subtotal</span>
                <span>{formatINR(order.subtotal || order.total_amount)}</span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>GST (Estimated)</span>
                <span>{formatINR(order.gst_amount || 0)}</span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>Shipping</span>
                <span>{formatINR(order.shipping_cost || 0)}</span>
              </div>
              <div className="flex justify-between font-medium text-[16px] text-text-primary pt-2 border-t border-neutral-divider mt-2">
                <span>Total</span>
                <span>{formatINR(order.total_amount)}</span>
              </div>
            </div>
          </div>

          {/* Timeline Update */}
          <div className="bg-card-bg border border-neutral-divider rounded-sm">
            <div className="p-4 border-b border-neutral-divider font-sans font-medium text-[15px] text-text-primary">
              Update Status
            </div>
            <div className="p-6">
              <form onSubmit={handleUpdateStatus} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-[13px] text-text-secondary uppercase tracking-widest mb-2">Fulfillment Status</label>
                    <select 
                      className="w-full p-3 border border-neutral-border-default rounded-sm font-sans text-[15px] focus:outline-none focus:border-muga-gold bg-page-bg"
                      value={status}
                      onChange={e => setStatus(e.target.value)}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-sans text-[13px] text-text-secondary uppercase tracking-widest mb-2">Internal Note (Optional)</label>
                  <input 
                    type="text" 
                    className="w-full p-3 border border-neutral-border-default rounded-sm font-sans text-[15px] focus:outline-none focus:border-muga-gold bg-page-bg"
                    placeholder="e.g. Dispatched via BlueDart AWB 123456"
                    value={note}
                    onChange={e => setNote(e.target.value)}
                  />
                </div>
                <div className="flex justify-end">
                  <Button variant="primary" type="submit" isLoading={isSaving} className="flex items-center gap-2">
                    <Save size={16} /> Update Order
                  </Button>
                </div>
              </form>

              {/* Timeline Display */}
              <div className="mt-8 space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-neutral-divider before:to-transparent">
                {timeline.map((event: any, i) => (
                  <div key={event.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-page-secondary text-text-secondary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow shadow-neutral-border-default z-10">
                      {event.status === 'delivered' ? <CheckCircle size={16} className="text-semantic-success" /> : 
                       event.status === 'shipped' ? <Truck size={16} className="text-gamusa-red" /> :
                       event.status === 'processing' ? <PackageCheck size={16} className="text-muga-gold" /> :
                       <Clock size={16} />
                      }
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-sm border border-neutral-divider bg-page-bg">
                      <div className="flex items-center justify-between mb-1">
                        <div className="font-sans font-medium text-[14px] text-text-primary capitalize">{event.status}</div>
                        <time className="font-sans text-[12px] text-text-secondary">
                          {new Date(event.created_at).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}
                        </time>
                      </div>
                      {event.note && (
                        <div className="font-sans text-[13px] text-text-secondary mt-2">{event.note}</div>
                      )}
                      {event.profiles?.full_name && (
                        <div className="font-sans text-[11px] text-text-secondary mt-2 text-right">by {event.profiles.full_name}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column */}
        <div className="space-y-8">
          
          {/* Customer Info */}
          <div className="bg-card-bg border border-neutral-divider rounded-sm">
            <div className="p-4 border-b border-neutral-divider font-sans font-medium text-[15px] text-text-primary">
              Customer
            </div>
            <div className="p-4 space-y-4 font-sans text-[14px]">
              <div>
                <p className="font-medium text-text-primary">{order.profiles?.full_name || 'Guest User'}</p>
                <p className="text-text-secondary">{order.contact_email}</p>
                <p className="text-text-secondary">{order.profiles?.phone}</p>
              </div>
              <div className="pt-4 border-t border-neutral-divider">
                <p className="font-medium text-text-primary mb-1">Shipping Address</p>
                <p className="text-text-secondary">
                  {order.shipping_address?.firstName} {order.shipping_address?.lastName}<br />
                  {order.shipping_address?.addressLine1}<br />
                  {order.shipping_address?.city}, {order.shipping_address?.state} {order.shipping_address?.pincode}
                </p>
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-card-bg border border-neutral-divider rounded-sm">
            <div className="p-4 border-b border-neutral-divider font-sans font-medium text-[15px] text-text-primary">
              Payment
            </div>
            <div className="p-4 space-y-2 font-sans text-[14px]">
              <div className="flex justify-between">
                <span className="text-text-secondary">Method</span>
                <span className="text-text-primary capitalize">{order.payment_method || 'Razorpay'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Transaction ID</span>
                <span className="text-text-primary text-[12px] break-all max-w-[150px] text-right">{order.payment_id || '—'}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
