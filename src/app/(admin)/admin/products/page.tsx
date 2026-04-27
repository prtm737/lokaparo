'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, Search, Edit, Trash2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { formatINR } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { useToast } from '@/components/ui/Toast'

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const { addToast } = useToast()

  const fetchProducts = async () => {
    setIsLoading(true)
    let query = supabase.from('products').select('*, categories(name)').order('created_at', { ascending: false })
    
    if (search) {
      query = query.ilike('title', `%${search}%`)
    }

    const { data } = await query
    setProducts(data || [])
    setIsLoading(false)
  }

  useEffect(() => {
    fetchProducts()
  }, [search])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return
    
    const { error } = await supabase.from('products').delete().eq('id', id)
    if (error) {
      addToast({ title: 'Error', message: error.message, type: 'error' })
    } else {
      addToast({ title: 'Deleted', message: 'Product has been deleted.', type: 'success' })
      fetchProducts()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="font-serif text-3xl text-text-primary">Products</h1>
        <Link href="/admin/products/new">
          <Button variant="primary" className="flex items-center gap-2">
            <Plus size={16} /> Add Product
          </Button>
        </Link>
      </div>

      <div className="bg-card-bg border border-neutral-divider rounded-sm overflow-hidden">
        <div className="p-4 border-b border-neutral-divider flex gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search products..." 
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
                <th className="px-6 py-4 font-medium">Product</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Inventory</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-divider text-[14px] text-text-primary">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-text-secondary">Loading...</td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-text-secondary">No products found.</td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="hover:bg-page-bg/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium">{product.title}</div>
                      <div className="text-[12px] text-text-secondary">{formatINR(product.price)} • {product.sku}</div>
                      {product.gi_certified && (
                        <Badge variant="muga" className="mt-1 text-[10px] px-1.5 py-0">GI Certified</Badge>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={product.status === 'active' ? 'muga' : 'default'} className="text-[11px]">
                        {product.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <span className={product.stock_quantity <= 5 && product.track_inventory ? 'text-gamusa-red font-medium' : ''}>
                        {product.track_inventory ? `${product.stock_quantity} in stock` : 'Not tracked'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {product.categories?.name || '—'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/products/${product.id}`}>
                          <button className="p-2 text-text-secondary hover:text-muga-gold transition-colors">
                            <Edit size={16} />
                          </button>
                        </Link>
                        <button onClick={() => handleDelete(product.id)} className="p-2 text-text-secondary hover:text-gamusa-red transition-colors">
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
