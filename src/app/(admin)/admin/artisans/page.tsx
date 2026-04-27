'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Plus, Search, Edit, Trash2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useToast } from '@/components/ui/Toast'

export default function AdminArtisansPage() {
  const [artisans, setArtisans] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const { addToast } = useToast()

  const fetchArtisans = async () => {
    setIsLoading(true)
    let query = supabase.from('artisans').select('*').order('created_at', { ascending: false })
    
    if (search) {
      query = query.ilike('name', `%${search}%`)
    }

    const { data } = await query
    setArtisans(data || [])
    setIsLoading(false)
  }

  useEffect(() => {
    fetchArtisans()
  }, [search])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this artisan profile?')) return
    
    const { error } = await supabase.from('artisans').delete().eq('id', id)
    if (error) {
      addToast({ title: 'Error', message: error.message, type: 'error' })
    } else {
      addToast({ title: 'Deleted', message: 'Artisan profile has been deleted.', type: 'success' })
      fetchArtisans()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="font-serif text-3xl text-text-primary">Artisans</h1>
        <Link href="/admin/artisans/new">
          <Button variant="primary" className="flex items-center gap-2">
            <Plus size={16} /> Add Artisan
          </Button>
        </Link>
      </div>

      <div className="bg-card-bg border border-neutral-divider rounded-sm overflow-hidden">
        <div className="p-4 border-b border-neutral-divider flex gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search artisans..." 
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
                <th className="px-6 py-4 font-medium">Artisan</th>
                <th className="px-6 py-4 font-medium">Craft & Region</th>
                <th className="px-6 py-4 font-medium">Experience</th>
                <th className="px-6 py-4 font-medium">Featured</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-divider text-[14px] text-text-primary">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-text-secondary">Loading...</td>
                </tr>
              ) : artisans.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-text-secondary">No artisans found.</td>
                </tr>
              ) : (
                artisans.map((artisan) => (
                  <tr key={artisan.id} className="hover:bg-page-bg/50 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full overflow-hidden relative bg-neutral-skeleton shrink-0">
                        {artisan.photo_url ? (
                          <Image src={artisan.photo_url} alt={artisan.name} fill className="object-cover" />
                        ) : null}
                      </div>
                      <div>
                        <div className="font-medium">{artisan.name}</div>
                        <div className="text-[12px] text-text-secondary">{artisan.assamese_name}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium">{artisan.craft_specialty || '—'}</div>
                      <div className="text-[12px] text-text-secondary">{artisan.region || '—'}</div>
                    </td>
                    <td className="px-6 py-4">
                      {artisan.years_experience ? `${artisan.years_experience} years` : '—'}
                    </td>
                    <td className="px-6 py-4">
                      {artisan.is_featured ? (
                        <Badge variant="muga" className="text-[11px]">Featured</Badge>
                      ) : '—'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/artisans/${artisan.id}`}>
                          <button className="p-2 text-text-secondary hover:text-muga-gold transition-colors">
                            <Edit size={16} />
                          </button>
                        </Link>
                        <button onClick={() => handleDelete(artisan.id)} className="p-2 text-text-secondary hover:text-gamusa-red transition-colors">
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
