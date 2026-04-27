'use client'

import { useState } from 'react'
import { Upload, X, Image as ImageIcon } from 'lucide-react'
import Image from 'next/image'
import { supabase } from '@/lib/supabase'

interface ImageUploadProps {
  label: string
  value: string | string[]
  onChange: (value: any) => void
  multiple?: boolean
}

export function ImageUpload({ label, value, onChange, multiple = false }: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const fileExt = file.name.split('.').pop()
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`
        const filePath = fileName // Upload to root of bucket for simplicity

        const { error: uploadError, data } = await supabase.storage
          .from('products')
          .upload(filePath, file)

        if (uploadError) {
          if (uploadError.message === 'Bucket not found') {
            throw new Error("Storage bucket 'products' not found. Please ensure you have created a PUBLIC bucket named 'products' in your Supabase Storage dashboard.")
          }
          throw uploadError
        }

        const { data: { publicUrl } } = supabase.storage
          .from('products')
          .getPublicUrl(filePath)

        return publicUrl
      })

      const urls = await Promise.all(uploadPromises)
      
      if (multiple) {
        onChange([...(Array.isArray(value) ? value : []), ...urls])
      } else {
        onChange(urls[0])
      }
    } catch (error: any) {
      console.error('Upload error:', error)
      alert('Error uploading image: ' + error.message)
    } finally {
      setIsUploading(false)
    }
  }

  const removeImage = (urlToRemove: string) => {
    if (multiple) {
      onChange((value as string[]).filter(url => url !== urlToRemove))
    } else {
      onChange('')
    }
  }

  return (
    <div className="space-y-2">
      <label className="block font-sans text-[13px] text-text-secondary uppercase tracking-widest">{label}</label>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Existing Images */}
        {multiple ? (
          (value as string[]).map((url, i) => (
            <div key={i} className="relative aspect-square border border-neutral-divider rounded-sm overflow-hidden group">
              <Image src={url} alt="Product" fill className="object-cover" />
              <button 
                onClick={() => removeImage(url)}
                className="absolute top-1 right-1 p-1 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={14} />
              </button>
            </div>
          ))
        ) : (
          value && (
            <div className="relative aspect-square border border-neutral-divider rounded-sm overflow-hidden group">
              <Image src={value as string} alt="Featured" fill className="object-cover" />
              <button 
                onClick={() => removeImage(value as string)}
                className="absolute top-1 right-1 p-1 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={14} />
              </button>
            </div>
          )
        )}

        {/* Upload Button */}
        {(multiple || !value) && (
          <label className="relative aspect-square border-2 border-dashed border-neutral-divider rounded-sm flex flex-col items-center justify-center cursor-pointer hover:border-muga-gold hover:bg-page-bg transition-all group">
            <input 
              type="file" 
              accept="image/*" 
              multiple={multiple} 
              className="hidden" 
              onChange={handleUpload}
              disabled={isUploading}
            />
            {isUploading ? (
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-muga-gold"></div>
            ) : (
              <>
                <Upload size={24} className="text-text-secondary group-hover:text-muga-gold mb-2" />
                <span className="text-[12px] text-text-secondary group-hover:text-muga-gold">Upload</span>
              </>
            )}
          </label>
        )}
      </div>
    </div>
  )
}
