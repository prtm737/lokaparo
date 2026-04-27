'use client'

import { useState, useEffect } from 'react'
import { Save, AlertCircle, Copy, Check } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'
import { ImageUpload } from '@/components/admin/ImageUpload'

export default function AdminSettingsPage() {
  const { addToast } = useToast()
  
  const [isSaving, setIsSaving] = useState(false)
  const [settingsId, setSettingsId] = useState<string | null>(null)
  const [existingColumns, setExistingColumns] = useState<string[]>([])
  const [showMigrationWarning, setShowMigrationWarning] = useState(false)
  const [formData, setFormData] = useState({
    site_name: '',
    assamese_site_name: '',
    tagline: '',
    contact_email: '',
    contact_phone: '',
    whatsapp_number: '',
    currency_symbol: '₹',
    gst_rate: 5,
    gi_badge_active: false,
    announcement_bar_active: false,
    announcement_bar_text: '',
    announcement_bar_color: '#C0392B',
    announcement_bar_link: '',
    logo_url: '',
    logo_inverted_url: '',
    favicon_url: '',
    payment_method_cod_active: true,
    social_instagram: '',
    social_facebook: '',
    social_youtube: '',
    meta_title: '',
    meta_description: '',
    og_image_url: '',
    about_hero_image_url: '',
    about_story_image_url: '',
    about_mission_tagline: '',
    shop_hero_heading: '',
    shop_hero_tagline: '',
    craft_heritage_heading: '',
    craft_heritage_tagline: '',
    brand_story_text: '',
    header_scripts: '',
    footer_scripts: ''
  })

  const sqlMigration = `ALTER TABLE site_settings 
ADD COLUMN IF NOT EXISTS logo_url TEXT,
ADD COLUMN IF NOT EXISTS logo_inverted_url TEXT,
ADD COLUMN IF NOT EXISTS favicon_url TEXT,
ADD COLUMN IF NOT EXISTS announcement_bar_color TEXT DEFAULT '#C0392B',
ADD COLUMN IF NOT EXISTS announcement_bar_link TEXT,
ADD COLUMN IF NOT EXISTS payment_method_cod_active BOOLEAN DEFAULT true,
ADD COLUMN IF NOT EXISTS social_instagram TEXT,
ADD COLUMN IF NOT EXISTS social_facebook TEXT,
ADD COLUMN IF NOT EXISTS social_youtube TEXT,
ADD COLUMN IF NOT EXISTS about_hero_image_url TEXT,
ADD COLUMN IF NOT EXISTS about_story_image_url TEXT,
ADD COLUMN IF NOT EXISTS about_mission_tagline TEXT,
ADD COLUMN IF NOT EXISTS shop_hero_heading TEXT,
ADD COLUMN IF NOT EXISTS shop_hero_tagline TEXT,
ADD COLUMN IF NOT EXISTS craft_heritage_heading TEXT,
ADD COLUMN IF NOT EXISTS craft_heritage_tagline TEXT,
ADD COLUMN IF NOT EXISTS brand_story_text TEXT,
ADD COLUMN IF NOT EXISTS header_scripts TEXT,
ADD COLUMN IF NOT EXISTS footer_scripts TEXT;

-- Create orders table if it doesn't exist
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id),
  contact_email TEXT NOT NULL,
  total_amount DECIMAL(12,2) NOT NULL,
  status TEXT DEFAULT 'processing',
  payment_status TEXT DEFAULT 'pending',
  payment_method TEXT NOT NULL,
  shipping_address JSONB NOT NULL,
  billing_address JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ensure storage bucket "products" exists and is public
INSERT INTO storage.buckets (id, name, public)
VALUES ('products', 'products', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Allow public access to read files in "products" bucket
CREATE POLICY "Public Access" ON storage.objects FOR SELECT USING (bucket_id = 'products');

-- Allow authenticated users to upload files to "products" bucket
CREATE POLICY "Auth Upload" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'products' AND auth.role() = 'authenticated');

-- Create order_items table if it doesn't exist
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL,
  variant_id UUID,
  quantity INTEGER NOT NULL,
  price_at_time DECIMAL(12,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create a bucket for products if you haven't (Note: This must be done in the Supabase UI Storage section)
-- 1. Go to Storage
-- 2. Create a new bucket named 'products'
-- 3. Set it to 'Public'
`

  const [copied, setCopied] = useState(false)

  useEffect(() => {
    supabase.from('site_settings').select('*').limit(1).single()
      .then(({ data }) => {
        if (data) {
          setSettingsId(data.id)
          const columns = Object.keys(data)
          setExistingColumns(columns)
          
          // Check if key columns are missing
          const requiredColumns = ['footer_scripts', 'logo_url', 'about_hero_image_url', 'shop_hero_heading', 'brand_story_text']
          const missingAny = requiredColumns.some(col => !columns.includes(col))
          
          if (missingAny) {
            setShowMigrationWarning(true)
          }

          setFormData({
            site_name: data.site_name || '',
            assamese_site_name: data.assamese_site_name || '',
            tagline: data.tagline || '',
            contact_email: data.contact_email || '',
            contact_phone: data.contact_phone || '',
            whatsapp_number: data.whatsapp_number || '',
            currency_symbol: data.currency_symbol || '₹',
            gst_rate: data.gst_rate || 5,
            gi_badge_active: data.gi_badge_active || false,
            announcement_bar_active: data.announcement_bar_active || false,
            announcement_bar_text: data.announcement_bar_text || '',
            announcement_bar_color: data.announcement_bar_color || '#C0392B',
            announcement_bar_link: data.announcement_bar_link || '',
            logo_url: data.logo_url || '',
            logo_inverted_url: data.logo_inverted_url || '',
            favicon_url: data.favicon_url || '',
            payment_method_cod_active: data.payment_method_cod_active ?? true,
            social_instagram: data.social_instagram || '',
            social_facebook: data.social_facebook || '',
            social_youtube: data.social_youtube || '',
            meta_title: data.meta_title || '',
            meta_description: data.meta_description || '',
            og_image_url: data.og_image_url || '',
            about_hero_image_url: data.about_hero_image_url || '',
            about_story_image_url: data.about_story_image_url || '',
            about_mission_tagline: data.about_mission_tagline || '',
            shop_hero_heading: data.shop_hero_heading || '',
            shop_hero_tagline: data.shop_hero_tagline || '',
            craft_heritage_heading: data.craft_heritage_heading || '',
            craft_heritage_tagline: data.craft_heritage_tagline || '',
            brand_story_text: data.brand_story_text || '',
            header_scripts: data.header_scripts || '',
            footer_scripts: data.footer_scripts || ''
          })
        }
      })
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    
    if (settingsId) {
      // Filter formData to only include existing columns in DB
      const safeData = Object.keys(formData)
        .filter(key => existingColumns.includes(key))
        .reduce((obj, key) => {
          obj[key] = (formData as any)[key]
          return obj
        }, {} as any)

      const { error } = await supabase.from('site_settings').update(safeData).eq('id', settingsId)
      
      if (error) {
        addToast({ title: 'Error', message: error.message, type: 'error' })
      } else {
        addToast({ 
          title: 'Success', 
          message: showMigrationWarning 
            ? 'Basic settings saved. Some features still need database setup.' 
            : 'Settings have been updated.', 
          type: 'success' 
        })
      }
    }
    
    setIsSaving(false)
  }

  const copyMigration = () => {
    navigator.clipboard.writeText(sqlMigration)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    addToast({ title: 'Copied', message: 'SQL script copied to clipboard.', type: 'success' })
  }

  return (
    <div className="max-w-5xl space-y-10 pb-20">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl text-text-primary">Store Settings</h1>
      </div>

      {showMigrationWarning && (
        <div className="bg-amber-50 border border-amber-200 rounded-sm p-6 space-y-4">
          <div className="flex items-start gap-4">
            <AlertCircle className="text-amber-600 mt-1 flex-shrink-0" size={20} />
            <div className="space-y-1">
              <h3 className="font-sans font-medium text-amber-900">Database Setup Required</h3>
              <p className="font-sans text-[14px] text-amber-700 leading-relaxed">
                Some new features (Logo upload, Social Media, Custom Scripts) require additional database columns. 
                Please run the following SQL script in your Supabase SQL Editor to enable them.
              </p>
            </div>
          </div>
          <div className="relative">
            <pre className="bg-white border border-amber-200 p-4 rounded-sm font-mono text-[12px] text-amber-800 overflow-x-auto">
              {sqlMigration}
            </pre>
            <button 
              onClick={copyMigration}
              className="absolute top-3 right-3 p-2 bg-amber-100 hover:bg-amber-200 text-amber-700 rounded-sm transition-colors"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-12">
        
        {/* Brand */}
        <section className="bg-card-bg p-8 border border-neutral-divider rounded-sm space-y-8">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-3">Brand Identity</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Input label="Site Name" required value={formData.site_name} onChange={e => setFormData({...formData, site_name: e.target.value})} />
            <Input label="Assamese Site Name" value={formData.assamese_site_name} onChange={e => setFormData({...formData, assamese_site_name: e.target.value})} />
            <div className="md:col-span-2">
              <Input label="Tagline" value={formData.tagline} onChange={e => setFormData({...formData, tagline: e.target.value})} />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
            <ImageUpload label="Main Logo" value={formData.logo_url} onChange={url => setFormData({...formData, logo_url: url})} />
            <ImageUpload label="Inverted Logo" value={formData.logo_inverted_url} onChange={url => setFormData({...formData, logo_inverted_url: url})} />
            <ImageUpload label="Favicon" value={formData.favicon_url} onChange={url => setFormData({...formData, favicon_url: url})} />
          </div>
        </section>

        {/* Contact & Support */}
        <section className="bg-card-bg p-8 border border-neutral-divider rounded-sm space-y-8">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-3">Contact & Support</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Input label="Support Email" value={formData.contact_email} onChange={e => setFormData({...formData, contact_email: e.target.value})} />
            <Input label="Support Phone" value={formData.contact_phone} onChange={e => setFormData({...formData, contact_phone: e.target.value})} />
            <Input label="WhatsApp Number" placeholder="+91..." value={formData.whatsapp_number} onChange={e => setFormData({...formData, whatsapp_number: e.target.value})} />
          </div>
        </section>

        {/* Commerce */}
        <section className="bg-card-bg p-8 border border-neutral-divider rounded-sm space-y-8">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-3">Commerce Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Input label="Currency Symbol" value={formData.currency_symbol} onChange={e => setFormData({...formData, currency_symbol: e.target.value})} />
            <Input label="GST Rate (%)" type="number" step="0.1" value={formData.gst_rate.toString()} onChange={e => setFormData({...formData, gst_rate: parseFloat(e.target.value)})} />
          </div>
          
          <div className="pt-4 border-t border-neutral-divider">
            <h3 className="font-sans text-[13px] font-medium uppercase tracking-widest text-text-secondary mb-4">Payment Methods</h3>
            <label className="flex items-center gap-4 cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-5 h-5 text-muga-gold focus:ring-muga-gold rounded-sm border-neutral-border-default transition-all"
                checked={formData.payment_method_cod_active}
                onChange={e => setFormData({...formData, payment_method_cod_active: e.target.checked})}
              />
              <span className="font-sans text-[15px] text-text-primary group-hover:text-muga-gold transition-colors">Enable Cash on Delivery (COD)</span>
            </label>
          </div>
        </section>

        {/* Global Features */}
        <section className="bg-card-bg p-8 border border-neutral-divider rounded-sm space-y-8">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-3">Global Features</h2>
          
          <label className="flex items-start gap-4 cursor-pointer group">
            <input 
              type="checkbox" 
              className="w-5 h-5 mt-1 text-muga-gold focus:ring-muga-gold rounded-sm border-neutral-border-default transition-all"
              checked={formData.gi_badge_active}
              onChange={e => setFormData({...formData, gi_badge_active: e.target.checked})}
            />
            <div>
              <span className="block font-sans text-[15px] font-medium text-text-primary group-hover:text-muga-gold transition-colors">Enable GI Badge Globally</span>
              <span className="block font-sans text-[13px] text-text-secondary">Show the Geographical Indication badge on certified products across the site.</span>
            </div>
          </label>

          <div className="pt-6 border-t border-neutral-divider space-y-6">
            <label className="flex items-center gap-4 cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-5 h-5 text-muga-gold focus:ring-muga-gold rounded-sm border-neutral-border-default transition-all"
                checked={formData.announcement_bar_active}
                onChange={e => setFormData({...formData, announcement_bar_active: e.target.checked})}
              />
              <span className="font-sans text-[15px] font-medium text-text-primary group-hover:text-muga-gold transition-colors">Enable Announcement Bar</span>
            </label>
            
            {formData.announcement_bar_active && (
              <div className="grid grid-cols-1 gap-8 animate-in fade-in slide-in-from-top-2 duration-300">
                <Input label="Announcement Text" value={formData.announcement_bar_text} onChange={e => setFormData({...formData, announcement_bar_text: e.target.value})} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="block font-sans text-[13px] font-medium uppercase tracking-widest text-text-secondary">Bar Background Color</label>
                    <div className="flex gap-4 items-center">
                      <input 
                        type="color" 
                        className="w-12 h-12 rounded-sm border border-neutral-divider cursor-pointer p-1 bg-white" 
                        value={formData.announcement_bar_color} 
                        onChange={e => setFormData({...formData, announcement_bar_color: e.target.value})} 
                      />
                      <code className="bg-page-bg px-3 py-2 rounded-sm text-[14px] border border-neutral-divider">{formData.announcement_bar_color}</code>
                    </div>
                  </div>
                  <Input label="Action Link (Optional)" placeholder="/collections/new" value={formData.announcement_bar_link} onChange={e => setFormData({...formData, announcement_bar_link: e.target.value})} />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Dynamic Page Content */}
        <section className="bg-card-bg p-8 border border-neutral-divider rounded-sm space-y-12">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-3">Page Content & Taglines</h2>
          
          {/* Home Page Content */}
          <div className="space-y-8">
            <h3 className="font-sans text-[13px] font-bold uppercase tracking-widest text-muga-gold">Home Page</h3>
            <div className="space-y-6">
              <Input label="Brand Story Tagline" value={formData.brand_story_text} onChange={e => setFormData({...formData, brand_story_text: e.target.value})} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Input label="Craft Heritage Heading" value={formData.craft_heritage_heading} onChange={e => setFormData({...formData, craft_heritage_heading: e.target.value})} />
                <Input label="Craft Heritage Tagline" value={formData.craft_heritage_tagline} onChange={e => setFormData({...formData, craft_heritage_tagline: e.target.value})} />
              </div>
            </div>
          </div>

          {/* Shop Page Content */}
          <div className="space-y-8 pt-8 border-t border-neutral-divider">
            <h3 className="font-sans text-[13px] font-bold uppercase tracking-widest text-muga-gold">Shop Page</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Input label="Shop Hero Heading" value={formData.shop_hero_heading} onChange={e => setFormData({...formData, shop_hero_heading: e.target.value})} />
              <Input label="Shop Hero Tagline" value={formData.shop_hero_tagline} onChange={e => setFormData({...formData, shop_hero_tagline: e.target.value})} />
            </div>
          </div>

          {/* About Page Content */}
          <div className="space-y-8 pt-8 border-t border-neutral-divider">
            <h3 className="font-sans text-[13px] font-bold uppercase tracking-widest text-muga-gold">About Page</h3>
            <div className="space-y-8">
              <Input label="Mission Statement / Tagline" value={formData.about_mission_tagline} onChange={e => setFormData({...formData, about_mission_tagline: e.target.value})} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ImageUpload label="Hero Feature Image" value={formData.about_hero_image_url} onChange={url => setFormData({...formData, about_hero_image_url: url})} />
                <ImageUpload label="Story Feature Image" value={formData.about_story_image_url} onChange={url => setFormData({...formData, about_story_image_url: url})} />
              </div>
            </div>
          </div>
        </section>

        {/* Social Media */}
        <section className="bg-card-bg p-8 border border-neutral-divider rounded-sm space-y-8">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-3">Social Connections</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Input label="Instagram URL" placeholder="https://instagram.com/..." value={formData.social_instagram} onChange={e => setFormData({...formData, social_instagram: e.target.value})} />
            <Input label="Facebook URL" placeholder="https://facebook.com/..." value={formData.social_facebook} onChange={e => setFormData({...formData, social_facebook: e.target.value})} />
            <Input label="YouTube URL" placeholder="https://youtube.com/..." value={formData.social_youtube} onChange={e => setFormData({...formData, social_youtube: e.target.value})} />
          </div>
        </section>

        {/* SEO & Search */}
        <section className="bg-card-bg p-8 border border-neutral-divider rounded-sm space-y-8">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-3">SEO & Discovery</h2>
          <div className="space-y-8">
            <Input 
              label="Default Meta Title" 
              placeholder="Lokaparo | Premium Assamese Heritage" 
              value={formData.meta_title} 
              onChange={e => setFormData({...formData, meta_title: e.target.value})} 
            />
            <div className="space-y-3">
              <label className="font-sans text-[13px] font-medium uppercase tracking-widest text-text-secondary">Default Meta Description</label>
              <textarea 
                className="w-full p-5 border border-neutral-border-default rounded-sm font-sans text-[15px] focus:outline-none focus:border-muga-gold bg-page-bg h-32 leading-relaxed"
                placeholder="Briefly describe your store for search engines..."
                value={formData.meta_description}
                onChange={e => setFormData({...formData, meta_description: e.target.value})}
              />
            </div>
            <Input 
              label="OG Image URL (Social Sharing)" 
              placeholder="https://example.com/og-image.jpg" 
              value={formData.og_image_url} 
              onChange={e => setFormData({...formData, og_image_url: e.target.value})} 
            />
          </div>
        </section>

        {/* Scripts & Tracking */}
        <section className="bg-card-bg p-8 border border-neutral-divider rounded-sm space-y-8">
          <h2 className="font-sans font-medium text-[16px] text-text-primary border-b border-neutral-divider pb-3">Advanced Tracking</h2>
          <div className="space-y-8">
            <div className="space-y-3">
              <label className="font-sans text-[13px] font-medium uppercase tracking-widest text-text-secondary">Header Scripts</label>
              <textarea 
                className="w-full p-5 border border-neutral-border-default rounded-sm font-mono text-[13px] focus:outline-none focus:border-muga-gold bg-page-bg h-40 leading-relaxed"
                placeholder="<!-- Google Analytics, Facebook Pixel, etc. -->"
                value={formData.header_scripts}
                onChange={e => setFormData({...formData, header_scripts: e.target.value})}
              />
            </div>
            <div className="space-y-3">
              <label className="font-sans text-[13px] font-medium uppercase tracking-widest text-text-secondary">Footer Scripts</label>
              <textarea 
                className="w-full p-5 border border-neutral-border-default rounded-sm font-mono text-[13px] focus:outline-none focus:border-muga-gold bg-page-bg h-40 leading-relaxed"
                placeholder="<!-- Additional tracking or support scripts -->"
                value={formData.footer_scripts}
                onChange={e => setFormData({...formData, footer_scripts: e.target.value})}
              />
            </div>
          </div>
        </section>

        <div className="flex justify-end gap-6 pb-20 border-t border-neutral-divider pt-10">
          <Button variant="primary" size="lg" type="submit" isLoading={isSaving} className="px-12 h-14 text-[16px] flex items-center gap-3 shadow-xl">
            <Save size={20} /> Save All Changes
          </Button>
        </div>
      </form>
    </div>
  )
}

