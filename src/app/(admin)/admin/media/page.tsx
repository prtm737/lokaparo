'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Image as ImageIcon, Search, Trash2, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

export default function MediaPage() {
  const [media, setMedia] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { addToast } = useToast()

  useEffect(() => {
    fetchMedia()
  }, [])

  async function fetchMedia() {
    setIsLoading(true)
    // In a real app, you might want to list files from Supabase Storage
    // For now, we'll fetch from a 'media' table or similar, or just show a message
    const { data, error } = await supabase
      .from('product_images')
      .select('image_url, id')
      .order('created_at', { ascending: false })
    
    if (data) {
      // De-duplicate URLs
      const unique = Array.from(new Set(data.map(m => m.image_url))).map(url => {
        return data.find(m => m.image_url === url)
      })
      setMedia(unique)
    }
    setIsLoading(false)
  }

  async function handleDelete(url: string) {
    if (!confirm('Are you sure you want to delete this image? This will not remove it from storage but will remove the reference.')) return
    
    const { error } = await supabase.from('product_images').delete().eq('image_url', url)
    if (error) {
      addToast({ title: 'Error', message: error.message, type: 'error' })
    } else {
      setMedia(prev => prev.filter(m => m.image_url !== url))
      addToast({ title: 'Success', message: 'Reference removed.', type: 'success' })
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl text-text-primary">Media Library</h1>
        <Button variant="outline" onClick={fetchMedia} className="flex items-center gap-2">
          Refresh
        </Button>
      </div>

      <div className="bg-card-bg border border-neutral-divider rounded-sm p-6">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-text-secondary font-sans">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-muga-gold mb-4"></div>
            Loading media...
          </div>
        ) : media.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-text-secondary font-sans">
            <ImageIcon size={48} className="mb-4 opacity-20" />
            No media found in the database.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {media.map((item, index) => (
              <div key={index} className="group relative aspect-square bg-page-bg border border-neutral-divider rounded-sm overflow-hidden">
                <img 
                  src={item.image_url} 
                  alt="" 
                  className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <a 
                    href={item.image_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 bg-white rounded-full text-text-primary hover:text-muga-gold"
                  >
                    <ExternalLink size={16} />
                  </a>
                  <button 
                    onClick={() => handleDelete(item.image_url)}
                    className="p-2 bg-white rounded-full text-text-primary hover:text-gamusa-red"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <p className="font-sans text-[13px] text-text-secondary italic">
        Note: This view shows images currently referenced in the product library.
      </p>
    </div>
  )
}
