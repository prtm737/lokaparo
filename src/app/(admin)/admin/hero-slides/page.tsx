'use client'

import { useState, useEffect } from 'react'
import { Plus, Trash2, Save, GripVertical, Image as ImageIcon } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'
import { ImageUpload } from '@/components/admin/ImageUpload'
import { motion, Reorder } from 'framer-motion'

interface Slide {
  id: string
  image_url: string
  secondary_image_url?: string
  heading: string
  assamese_subheading: string
  cta_text: string
  cta_link: string
  sort_order: number
  is_active: boolean
  feature_product_name?: string
  feature_product_tagline?: string
  feature_product_price?: number
  feature_product_link?: string
  feature_product_id?: string
}

export default function HeroSlidesPage() {
  const { addToast } = useToast()
  const [slides, setSlides] = useState<Slide[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [availableProducts, setAvailableProducts] = useState<any[]>([])

  useEffect(() => {
    fetchSlides()
  }, [])

  const fetchSlides = async () => {
    const { data, error } = await supabase
      .from('hero_slides')
      .select('*')
      .order('sort_order')
    
    if (error) {
      addToast({ title: 'Error', message: error.message, type: 'error' })
    } else {
      setSlides(data || [])
    }
    
    // Fetch products for the selector
    const { data: prodData } = await supabase.from('products').select('id, title, price, slug').eq('status', 'active')
    setAvailableProducts(prodData || [])
    
    setIsLoading(false)
  }

  const addSlide = () => {
    const newSlide: Slide = {
      id: Math.random().toString(36).substr(2, 9),
      image_url: '',
      secondary_image_url: '',
      heading: 'New Collection',
      assamese_subheading: 'নতুন সংগ্ৰহ',
      cta_text: 'Explore Now',
      cta_link: '/collections',
      sort_order: slides.length,
      is_active: true
    }
    setSlides([...slides, newSlide])
  }

  const removeSlide = (id: string) => {
    setSlides(slides.filter(s => s.id !== id))
  }

  const updateSlide = (id: string, updates: Partial<Slide>) => {
    setSlides(slides.map(s => s.id === id ? { ...s, ...updates } : s))
  }

  const handleSave = async () => {
    setIsSaving(true)
    
    // Delete existing slides
    const { error: deleteError } = await supabase.from('hero_slides').delete().neq('id', '00000000-0000-0000-0000-000000000000')
    
    if (deleteError) {
       addToast({ title: 'Error', message: deleteError.message, type: 'error' })
       setIsSaving(false)
       return
    }

    const slidesToSave = slides.map((s, index) => ({
      image_url: s.image_url,
      secondary_image_url: s.secondary_image_url,
      heading: s.heading,
      assamese_subheading: s.assamese_subheading,
      cta_text: s.cta_text,
      cta_link: s.cta_link,
      feature_product_name: s.feature_product_name,
      feature_product_tagline: s.feature_product_tagline,
      feature_product_price: s.feature_product_price,
      feature_product_link: s.feature_product_link,
      feature_product_id: s.feature_product_id,
      sort_order: index,
      is_active: s.is_active
    }))

    const { error: insertError } = await supabase.from('hero_slides').insert(slidesToSave)
    
    if (insertError) {
      addToast({ title: 'Error', message: insertError.message, type: 'error' })
    } else {
      addToast({ title: 'Success', message: 'Hero slides updated successfully', type: 'success' })
      fetchSlides()
    }
    setIsSaving(false)
  }

  if (isLoading) return <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-muga-gold border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="space-y-10 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-text-primary">Hero Slides</h1>
          <p className="text-text-secondary mt-1">Manage the images and text on your homepage hero section.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" onClick={addSlide} className="flex items-center gap-2">
            <Plus size={18} /> Add Slide
          </Button>
          <Button variant="primary" onClick={handleSave} isLoading={isSaving} className="flex items-center gap-2 shadow-xl">
            <Save size={18} /> Save Changes
          </Button>
        </div>
      </div>

      <Reorder.Group axis="y" values={slides} onReorder={setSlides} className="space-y-8">
        {slides.map((slide) => (
          <Reorder.Item 
            key={slide.id} 
            value={slide}
            className="bg-white border border-neutral-border-default rounded-[32px] p-10 shadow-sm hover:shadow-xl transition-all duration-500 relative overflow-hidden"
          >
            <div className="flex gap-10">
              <div className="cursor-grab active:cursor-grabbing text-neutral-divider hover:text-muga-gold transition-colors pt-2">
                <GripVertical size={32} />
              </div>
              
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Images */}
                <div className="lg:col-span-4 space-y-8">
                  <ImageUpload 
                    label="Main Background Image" 
                    value={slide.image_url} 
                    onChange={(url) => updateSlide(slide.id, { image_url: url })} 
                  />
                  <ImageUpload 
                    label="Floating Preview Image" 
                    value={slide.secondary_image_url || ''} 
                    onChange={(url) => updateSlide(slide.id, { secondary_image_url: url })} 
                  />
                </div>

                {/* Content */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="md:col-span-2">
                    <Input 
                      label="Main Heading" 
                      value={slide.heading} 
                      onChange={(e) => updateSlide(slide.id, { heading: e.target.value })} 
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-sans text-[13px] font-medium uppercase tracking-widest text-text-secondary mb-3">Subheading / Description</label>
                    <textarea 
                      className="w-full p-4 border border-neutral-border-default rounded-xl font-sans text-[15px] focus:outline-none focus:border-muga-gold bg-page-bg h-24"
                      value={slide.assamese_subheading}
                      onChange={(e) => updateSlide(slide.id, { assamese_subheading: e.target.value })}
                    />
                  </div>
                  <Input 
                    label="CTA Button Text" 
                    value={slide.cta_text} 
                    onChange={(e) => updateSlide(slide.id, { cta_text: e.target.value })} 
                  />
                  <Input 
                    label="CTA Link URL" 
                    value={slide.cta_link} 
                    onChange={(e) => updateSlide(slide.id, { cta_link: e.target.value })} 
                  />
                  
                  {/* Featured Product Fields */}
                  <div className="md:col-span-2 border-t border-neutral-divider pt-8 mt-4 space-y-8">
                    <h4 className="font-sans text-[13px] font-bold uppercase tracking-[0.2em] text-muga-gold">Featured Product Card</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <Input 
                        label="Product Name" 
                        placeholder="e.g. Pure Muga Silk"
                        value={slide.feature_product_name || ''} 
                        onChange={(e) => updateSlide(slide.id, { feature_product_name: e.target.value })} 
                      />
                      <Input 
                        label="Product Tagline" 
                        placeholder="e.g. The Golden Thread"
                        value={slide.feature_product_tagline || ''} 
                        onChange={(e) => updateSlide(slide.id, { feature_product_tagline: e.target.value })} 
                      />
                      <Input 
                        label="Price (₹)" 
                        type="number"
                        value={slide.feature_product_price?.toString() || ''} 
                        onChange={(e) => updateSlide(slide.id, { feature_product_price: parseFloat(e.target.value) })} 
                      />
                      <Input 
                        label="Product Link" 
                        placeholder="/products/your-product"
                        value={slide.feature_product_link || ''} 
                        onChange={(e) => updateSlide(slide.id, { feature_product_link: e.target.value })} 
                      />
                      <div className="md:col-span-2">
                        <label className="block font-sans text-[13px] font-medium uppercase tracking-widest text-text-secondary mb-3 italic">Quick Link from Inventory</label>
                        <select 
                          className="w-full p-4 border border-neutral-border-default rounded-xl font-sans text-[15px] focus:outline-none focus:border-muga-gold bg-page-bg"
                          onChange={(e) => {
                            const prod = availableProducts.find(p => p.id === e.target.value)
                            if (prod) {
                              updateSlide(slide.id, {
                                feature_product_id: prod.id,
                                feature_product_name: prod.title,
                                feature_product_price: prod.price,
                                feature_product_link: `/products/${prod.slug}`
                              })
                            }
                          }}
                        >
                          <option value="">Select a product to auto-fill...</option>
                          {availableProducts.map(p => (
                            <option key={p.id} value={p.id}>{p.title} (₹{p.price})</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 pt-4">
                     <label className="flex items-center gap-3 cursor-pointer group">
                        <input 
                          type="checkbox" 
                          checked={slide.is_active} 
                          onChange={(e) => updateSlide(slide.id, { is_active: e.target.checked })}
                          className="w-6 h-6 text-muga-gold rounded-lg border-neutral-border-default focus:ring-muga-gold transition-all"
                        />
                        <span className="text-[14px] font-bold uppercase tracking-widest text-text-secondary group-hover:text-text-primary transition-colors">Visible on Site</span>
                     </label>
                     <button 
                        onClick={() => removeSlide(slide.id)}
                        className="ml-auto flex items-center gap-2 text-gamusa-red hover:bg-gamusa-red/5 px-6 py-3 rounded-xl transition-all text-[13px] font-bold uppercase tracking-widest"
                      >
                        <Trash2 size={18} /> Remove Slide
                      </button>
                  </div>
                </div>
              </div>
            </div>
          </Reorder.Item>
        ))}
      </Reorder.Group>

      {slides.length === 0 && (
        <div className="bg-white border-2 border-dashed border-neutral-divider rounded-3xl py-20 text-center">
           <ImageIcon size={48} className="mx-auto text-neutral-divider mb-4" />
           <p className="text-text-secondary">No slides added yet. Click "Add Slide" to get started.</p>
        </div>
      )}
    </div>
  )
}
