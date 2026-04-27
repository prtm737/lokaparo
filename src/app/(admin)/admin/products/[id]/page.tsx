'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { ArrowLeft, Save, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'
import { ImageUpload } from '@/components/admin/ImageUpload'

export default function EditProductPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string
  const { addToast } = useToast()
  
  const [categories, setCategories] = useState<any[]>([])
  const [artisans, setArtisans] = useState<any[]>([])
  const [isSaving, setIsSaving] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  
  const [formData, setFormData] = useState({
    title: '',
    assamese_title: '',
    slug: '',
    description: '',
    price: '',
    sale_price: '',
    sku: '',
    status: 'draft',
    stock_quantity: 0,
    track_inventory: true,
    category_id: '',
    material: '',
    craft_type: '',
    origin_region: '',
    gi_certified: false,
    selected_artisan: '',
    featured_image: '',
    gallery_images: [] as string[],
    care_instructions: ''
  })

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true)
      const { data: categoriesData } = await supabase.from('categories').select('*')
      const { data: artisansData } = await supabase.from('artisans').select('id, name')
      setCategories(categoriesData || [])
      setArtisans(artisansData || [])

      const { data: product, error } = await supabase
        .from('products')
        .select(`
          *,
          product_images(image_url, sort_order),
          product_artisans(artisan_id)
        `)
        .eq('id', id)
        .single()

      if (product && !error) {
        const featured = product.product_images?.find((img: any) => img.sort_order === 0)?.image_url || ''
        const gallery = product.product_images?.filter((img: any) => img.sort_order !== 0).map((img: any) => img.image_url) || []
        
        setFormData({
          title: product.title || '',
          assamese_title: product.assamese_title || '',
          slug: product.slug || '',
          description: product.description || '',
          price: product.price?.toString() || '',
          sale_price: product.sale_price?.toString() || '',
          sku: product.sku || '',
          status: product.status || 'draft',
          stock_quantity: product.stock_quantity || 0,
          track_inventory: product.track_inventory ?? true,
          category_id: product.category_id || '',
          material: product.material || '',
          craft_type: product.craft_type || '',
          origin_region: product.origin_region || '',
          gi_certified: product.gi_certified || false,
          selected_artisan: product.product_artisans?.[0]?.artisan_id || '',
          featured_image: featured,
          gallery_images: gallery,
          care_instructions: Array.isArray(product.care_instructions) ? product.care_instructions.join(', ') : (product.care_instructions || '')
        })
      }
      setIsLoading(false)
    }
    fetchData()
  }, [id])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    
    // Update product
    const { error } = await supabase.from('products').update({
      title: formData.title,
      assamese_title: formData.assamese_title,
      slug: formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      description: formData.description,
      price: parseFloat(formData.price),
      sale_price: formData.sale_price ? parseFloat(formData.sale_price) : null,
      sku: formData.sku,
      status: formData.status,
      stock_quantity: formData.stock_quantity,
      track_inventory: formData.track_inventory,
      category_id: formData.category_id || null,
      material: formData.material,
      craft_type: formData.craft_type,
      origin_region: formData.origin_region,
      gi_certified: formData.gi_certified,
      care_instructions: formData.care_instructions ? formData.care_instructions.split(',').map(s => s.trim()) : []
    }).eq('id', id)

    if (error) {
      addToast({ title: 'Error', message: error.message, type: 'error' })
      setIsSaving(false)
      return
    }

    // Update artisan link
    await supabase.from('product_artisans').delete().eq('product_id', id)
    if (formData.selected_artisan) {
      await supabase.from('product_artisans').insert({
        product_id: id,
        artisan_id: formData.selected_artisan
      })
    }

    // Update Images
    await supabase.from('product_images').delete().eq('product_id', id)
    const imagesToInsert = []
    if (formData.featured_image) {
      imagesToInsert.push({
        product_id: id,
        image_url: formData.featured_image,
        sort_order: 0
      })
    }
    formData.gallery_images.forEach((url, index) => {
      imagesToInsert.push({
        product_id: id,
        image_url: url,
        sort_order: index + 1
      })
    })

    if (imagesToInsert.length > 0) {
      await supabase.from('product_images').insert(imagesToInsert)
    }

    setIsSaving(false)
    addToast({ title: 'Success', message: 'Product updated successfully.', type: 'success' })
    router.push('/admin/products')
  }

  if (isLoading) return <div className="flex items-center justify-center h-full">Loading product...</div>

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/products" className="p-2 border border-neutral-divider rounded-sm text-text-secondary hover:text-text-primary hover:bg-card-bg transition-colors">
          <ArrowLeft size={16} />
        </Link>
        <h1 className="font-serif text-3xl text-text-primary">Edit Product</h1>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        
        {/* Basic Info */}
        <div className="bg-card-bg p-6 border border-neutral-divider rounded-sm space-y-6">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-2">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Title *" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            <Input label="Assamese Title (Optional)" value={formData.assamese_title} onChange={e => setFormData({...formData, assamese_title: e.target.value})} />
          </div>
          <Input label="Slug" value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} />
          
          <div>
            <label className="block font-sans text-[13px] text-text-secondary uppercase tracking-widest mb-2">Description</label>
            <textarea 
              rows={4}
              className="w-full p-3 border border-neutral-border-default rounded-sm font-sans text-[15px] focus:outline-none focus:border-muga-gold bg-transparent"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>
        </div>

        {/* Pricing & Inventory */}
        <div className="bg-card-bg p-6 border border-neutral-divider rounded-sm space-y-6">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-2">Pricing & Inventory</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Price (₹) *" type="number" step="0.01" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
            <Input label="Sale Price (₹)" type="number" step="0.01" value={formData.sale_price} onChange={e => setFormData({...formData, sale_price: e.target.value})} />
            <Input label="SKU *" required value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} />
            <Input label="Stock Quantity" type="number" value={formData.stock_quantity.toString()} onChange={e => setFormData({...formData, stock_quantity: parseInt(e.target.value) || 0})} />
          </div>
        </div>

        {/* Product Details (Conditional by Category) */}
        <div className="bg-card-bg p-6 border border-neutral-divider rounded-sm space-y-6">
          <div className="flex items-center justify-between border-b border-neutral-divider pb-2">
            <h2 className="font-sans font-medium text-[16px] text-text-primary">
              {(() => {
                const catName = categories.find(c => c.id === formData.category_id)?.name?.toLowerCase() || ''
                if (catName.includes('jewel')) return 'Jewellery Specifications'
                if (catName.includes('cloth') || catName.includes('apparel') || catName.includes('muga')) return 'Clothing & Textile Details'
                return 'Product Specifications'
              })()}
            </h2>
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-muga-gold" />
              <span className="text-[10px] uppercase tracking-widest text-text-secondary font-bold">Category specific fields</span>
            </div>
          </div>

          {(() => {
            const catName = categories.find(c => c.id === formData.category_id)?.name?.toLowerCase() || ''
            
            if (catName.includes('jewel')) {
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="Material Used" placeholder="e.g. 24K Gold, Pure Silver" value={formData.material} onChange={e => setFormData({...formData, material: e.target.value})} />
                  <Input label="Polish Used" placeholder="e.g. Gold Plated, Antique" value={formData.craft_type} onChange={e => setFormData({...formData, craft_type: e.target.value})} />
                  <Input label="Base Metal" placeholder="e.g. Copper, Silver" value={formData.origin_region} onChange={e => setFormData({...formData, origin_region: e.target.value})} />
                  <Input label="Stone Details" placeholder="e.g. Kemp Stones, Pearls" value={formData.care_instructions} onChange={e => setFormData({...formData, care_instructions: e.target.value})} />
                </div>
              )
            }

            if (catName.includes('cloth') || catName.includes('apparel') || catName.includes('muga')) {
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="Fabric Type" placeholder="e.g. Muga Silk, Eri Silk" value={formData.material} onChange={e => setFormData({...formData, material: e.target.value})} />
                  <Input label="Work / Embroidery" placeholder="e.g. Hand-woven, Zari" value={formData.craft_type} onChange={e => setFormData({...formData, craft_type: e.target.value})} />
                  <Input label="Length / Size" placeholder="e.g. 5.5 Meters, XL" value={formData.origin_region} onChange={e => setFormData({...formData, origin_region: e.target.value})} />
                  <Input label="Care Instructions" placeholder="e.g. Dry Clean Only" value={formData.care_instructions} onChange={e => setFormData({...formData, care_instructions: e.target.value})} />
                </div>
              )
            }

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Material" value={formData.material} onChange={e => setFormData({...formData, material: e.target.value})} />
                <Input label="Craft Type" value={formData.craft_type} onChange={e => setFormData({...formData, craft_type: e.target.value})} />
                <Input label="Origin Region" value={formData.origin_region} onChange={e => setFormData({...formData, origin_region: e.target.value})} />
                <Input label="Additional Info" value={formData.care_instructions} onChange={e => setFormData({...formData, care_instructions: e.target.value})} />
              </div>
            )
          })()}
          
          <div className="pt-4 border-t border-neutral-divider">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <label className="block font-sans text-[13px] text-text-secondary uppercase tracking-widest mb-2">Artisan Link</label>
                <select 
                  className="w-full md:w-64 p-3 border border-neutral-border-default rounded-sm font-sans text-[15px] focus:outline-none focus:border-muga-gold bg-page-bg"
                  value={formData.selected_artisan}
                  onChange={e => setFormData({...formData, selected_artisan: e.target.value})}
                >
                  <option value="">No Artisan Linked</option>
                  {artisans.map(a => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </select>
              </div>
              <label className="flex items-center gap-3 cursor-pointer self-end">
                <input 
                  type="checkbox" 
                  className="text-muga-gold focus:ring-muga-gold rounded-sm border-neutral-border-default"
                  checked={formData.gi_certified}
                  onChange={e => setFormData({...formData, gi_certified: e.target.checked})}
                />
                <span className="font-sans text-[15px] text-text-primary">Authentic Heritage / GI Certified</span>
              </label>
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="bg-card-bg p-6 border border-neutral-divider rounded-sm space-y-6">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-2">Product Media</h2>
          <ImageUpload 
            label="Featured Image *" 
            value={formData.featured_image} 
            onChange={(url) => setFormData({...formData, featured_image: url})} 
          />
          <ImageUpload 
            label="Gallery Images" 
            value={formData.gallery_images} 
            onChange={(urls) => setFormData({...formData, gallery_images: urls})} 
            multiple 
          />
        </div>

        {/* Organization */}
        <div className="bg-card-bg p-6 border border-neutral-divider rounded-sm space-y-6">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-2">Organization</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block font-sans text-[13px] text-text-secondary uppercase tracking-widest mb-2">Status</label>
              <select 
                className="w-full p-3 border border-neutral-border-default rounded-sm font-sans text-[15px] focus:outline-none focus:border-muga-gold bg-page-bg"
                value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value})}
              >
                <option value="draft">Draft</option>
                <option value="active">Active</option>
              </select>
            </div>
            <div>
              <label className="block font-sans text-[13px] text-text-secondary uppercase tracking-widest mb-2">Category</label>
              <select 
                className="w-full p-3 border border-neutral-border-default rounded-sm font-sans text-[15px] focus:outline-none focus:border-muga-gold bg-page-bg"
                value={formData.category_id}
                onChange={e => setFormData({...formData, category_id: e.target.value})}
              >
                <option value="">No Category</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4 pb-12">
          <Link href="/admin/products">
            <Button variant="outline" type="button">Cancel</Button>
          </Link>
          <Button variant="primary" type="submit" isLoading={isSaving} className="flex items-center gap-2">
            <Save size={16} /> Update Product
          </Button>
        </div>
      </form>
    </div>
  )
}
