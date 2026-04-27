'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

export default function NewArtisanPage() {
  const router = useRouter()
  const { addToast } = useToast()
  
  const [isSaving, setIsSaving] = useState(false)
  
  const [formData, setFormData] = useState({
    name: '',
    assamese_name: '',
    photo_url: '',
    craft_specialty: '',
    region: '',
    years_experience: '',
    short_bio: '',
    long_story: '',
    instagram_handle: '',
    is_featured: false
  })

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    
    const { error } = await supabase.from('artisans').insert({
      name: formData.name,
      assamese_name: formData.assamese_name,
      photo_url: formData.photo_url,
      craft_specialty: formData.craft_specialty,
      region: formData.region,
      years_experience: formData.years_experience ? parseInt(formData.years_experience) : null,
      short_bio: formData.short_bio,
      long_story: formData.long_story,
      instagram_handle: formData.instagram_handle,
      is_featured: formData.is_featured
    })

    setIsSaving(false)

    if (error) {
      addToast({ title: 'Error', message: error.message, type: 'error' })
      return
    }

    addToast({ title: 'Success', message: 'Artisan profile created.', type: 'success' })
    router.push('/admin/artisans')
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/artisans" className="p-2 border border-neutral-divider rounded-sm text-text-secondary hover:text-text-primary hover:bg-card-bg transition-colors">
          <ArrowLeft size={16} />
        </Link>
        <h1 className="font-serif text-3xl text-text-primary">Add Artisan</h1>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        
        {/* Basic Info */}
        <div className="bg-card-bg p-6 border border-neutral-divider rounded-sm space-y-6">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-2">Profile Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Name *" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            <Input label="Assamese Name" value={formData.assamese_name} onChange={e => setFormData({...formData, assamese_name: e.target.value})} />
            <Input label="Photo URL" value={formData.photo_url} onChange={e => setFormData({...formData, photo_url: e.target.value})} />
            <Input label="Instagram Handle" value={formData.instagram_handle} onChange={e => setFormData({...formData, instagram_handle: e.target.value})} />
          </div>
        </div>

        {/* Craft Details */}
        <div className="bg-card-bg p-6 border border-neutral-divider rounded-sm space-y-6">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-2">Craft Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input label="Craft Specialty" value={formData.craft_specialty} onChange={e => setFormData({...formData, craft_specialty: e.target.value})} />
            <Input label="Region (e.g. Sualkuchi)" value={formData.region} onChange={e => setFormData({...formData, region: e.target.value})} />
            <Input label="Years of Experience" type="number" value={formData.years_experience} onChange={e => setFormData({...formData, years_experience: e.target.value})} />
          </div>
        </div>

        {/* Story */}
        <div className="bg-card-bg p-6 border border-neutral-divider rounded-sm space-y-6">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-2">Artisan Story</h2>
          
          <div>
            <label className="block font-sans text-[13px] text-text-secondary uppercase tracking-widest mb-2">Short Bio (1-2 sentences)</label>
            <textarea 
              rows={3}
              className="w-full p-3 border border-neutral-border-default rounded-sm font-sans text-[15px] focus:outline-none focus:border-muga-gold bg-transparent"
              value={formData.short_bio}
              onChange={e => setFormData({...formData, short_bio: e.target.value})}
            />
          </div>

          <div>
            <label className="block font-sans text-[13px] text-text-secondary uppercase tracking-widest mb-2">Long Story</label>
            <textarea 
              rows={8}
              className="w-full p-3 border border-neutral-border-default rounded-sm font-sans text-[15px] focus:outline-none focus:border-muga-gold bg-transparent"
              value={formData.long_story}
              onChange={e => setFormData({...formData, long_story: e.target.value})}
            />
          </div>

          <label className="flex items-center gap-3 cursor-pointer mt-4">
            <input 
              type="checkbox" 
              className="text-muga-gold focus:ring-muga-gold rounded-sm border-neutral-border-default"
              checked={formData.is_featured}
              onChange={e => setFormData({...formData, is_featured: e.target.checked})}
            />
            <span className="font-sans text-[15px] text-text-primary">Feature this artisan on the homepage</span>
          </label>
        </div>

        <div className="flex justify-end gap-4 pb-12">
          <Link href="/admin/artisans">
            <Button variant="outline" type="button">Cancel</Button>
          </Link>
          <Button variant="primary" type="submit" isLoading={isSaving} className="flex items-center gap-2">
            <Save size={16} /> Save Artisan Profile
          </Button>
        </div>
      </form>
    </div>
  )
}
