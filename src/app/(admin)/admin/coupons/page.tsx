'use client'

import { useState, useEffect } from 'react'
import { Plus, Search, Edit2, Trash2, Tag } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useToast } from '@/components/ui/Toast'

export default function CouponsPage() {
  const [coupons, setCoupons] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const { addToast } = useToast()

  const fetchCoupons = async () => {
    setIsLoading(true)
    let query = supabase.from('coupons').select('*').order('created_at', { ascending: false })
    
    if (search) {
      query = query.ilike('code', `%${search}%`)
    }

    const { data, error } = await query
    if (error) {
      console.error(error)
    } else {
      setCoupons(data || [])
    }
    setIsLoading(false)
  }

  useEffect(() => {
    fetchCoupons()
  }, [search])

  const deleteCoupon = async (id: string) => {
    if (!confirm('Are you sure you want to delete this coupon?')) return
    
    const { error } = await supabase.from('coupons').delete().eq('id', id)
    if (error) {
      addToast({ title: 'Error', message: 'Failed to delete coupon.', type: 'error' })
    } else {
      addToast({ title: 'Success', message: 'Coupon deleted successfully.', type: 'order-confirmed' })
      fetchCoupons()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="font-serif text-3xl text-text-primary">Coupons</h1>
        <Button variant="primary" className="flex items-center gap-2">
          <Plus size={18} />
          Create Coupon
        </Button>
      </div>

      <div className="bg-card-bg border border-neutral-divider rounded-sm overflow-hidden">
        <div className="p-4 border-b border-neutral-divider flex gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search coupons..." 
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
                <th className="px-6 py-4 font-medium">Code</th>
                <th className="px-6 py-4 font-medium">Discount</th>
                <th className="px-6 py-4 font-medium">Usage</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Expiry</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-divider text-[14px] text-text-primary">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-text-secondary">Loading...</td>
                </tr>
              ) : coupons.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-text-secondary">No coupons found.</td>
                </tr>
              ) : (
                coupons.map((coupon) => (
                  <tr key={coupon.id} className="hover:bg-page-bg/50 transition-colors">
                    <td className="px-6 py-4 font-medium">
                      <div className="flex items-center gap-2">
                        <Tag size={16} className="text-gamusa-red" />
                        {coupon.code}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {coupon.discount_type === 'percentage' ? `${coupon.discount_value}% OFF` : `₹${coupon.discount_value} OFF`}
                    </td>
                    <td className="px-6 py-4 text-text-secondary">
                      {coupon.usage_count} / {coupon.usage_limit || '∞'}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={coupon.is_active ? 'muga' : 'default'}>
                        {coupon.is_active ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-text-secondary">
                      {coupon.expires_at ? new Date(coupon.expires_at).toLocaleDateString() : 'Never'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 text-text-secondary hover:text-text-primary transition-colors">
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => deleteCoupon(coupon.id)}
                          className="p-2 text-text-secondary hover:text-semantic-error transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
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
