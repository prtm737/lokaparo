'use client'

import { createContext, useEffect, useState, ReactNode } from 'react'
import { supabase } from '@/lib/supabase'

export interface SiteSettings {
  site_name: string
  assamese_site_name: string
  tagline: string
  logo_url: string | null
  logo_inverted_url: string | null
  favicon_url: string | null
  contact_email: string | null
  contact_phone: string | null
  whatsapp_number: string | null
  currency_code: string
  currency_symbol: string
  gst_rate: number
  gst_inclusive: boolean
  announcement_bar_active: boolean
  announcement_bar_text: string | null
  announcement_bar_link: string | null
  announcement_bar_color: string | null
  social_instagram: string | null
  social_facebook: string | null
  social_youtube: string | null
  social_pinterest: string | null
  gi_badge_active: boolean
  meta_title: string | null
  meta_description: string | null
  og_image_url: string | null
  header_scripts: string | null
  footer_scripts: string | null
  payment_method_cod_active: boolean
  // New Dynamic Content Fields
  about_hero_image_url: string | null
  about_story_image_url: string | null
  about_mission_tagline: string | null
  shop_hero_heading: string | null
  shop_hero_tagline: string | null
  craft_heritage_heading: string | null
  craft_heritage_tagline: string | null
  brand_story_text: string | null
  hero_slides: Array<{
    id: string
    image_url: string
    heading: string
    assamese_subheading: string
    cta_text: string
    cta_link: string
  }> | null
}

const defaultSettings: SiteSettings = {
  site_name: 'Lokaparo',
  assamese_site_name: 'লোকাপাৰো',
  tagline: 'From Assam’s Heart to Your Heritage',
  logo_url: null,
  logo_inverted_url: null,
  favicon_url: null,
  contact_email: null,
  contact_phone: null,
  whatsapp_number: '6900921879',
  currency_code: 'INR',
  currency_symbol: '₹',
  gst_rate: 5,
  gst_inclusive: false,
  announcement_bar_active: false,
  announcement_bar_text: null,
  announcement_bar_link: null,
  announcement_bar_color: '#C0392B',
  social_instagram: null,
  social_facebook: null,
  social_youtube: null,
  social_pinterest: null,
  gi_badge_active: false,
  meta_title: 'Lokaparo | Premium Assamese Heritage Textiles & Jewellery',
  meta_description: 'Discover the finest handwoven Muga Silk and traditional jewellery from the heart of Assam. Lokaparo preserves heritage through handcrafted excellence.',
  og_image_url: null,
  header_scripts: null,
  footer_scripts: null,
  payment_method_cod_active: true,
  // New Dynamic Content Defaults
  about_hero_image_url: '/jewellery.png',
  about_story_image_url: '/clothing.png',
  about_mission_tagline: '"Our purpose is not just to sell products, but to carry forward the heartbeat of Assam."',
  shop_hero_heading: 'Woven Stories',
  shop_hero_tagline: 'Discover pieces that bridge centuries of Assamese craftsmanship with contemporary elegance.',
  craft_heritage_heading: 'Why Choose Lokaparo?',
  craft_heritage_tagline: 'We combine traditional craftsmanship with contemporary aesthetics to bring you the finest Assamese heritage.',
  brand_story_text: '"From the looms of Sualkuchi to your wardrobe — every thread tells a story."',
  hero_slides: [
    {
      id: '1',
      image_url: 'https://images.unsplash.com/photo-1610030469617-64906f0e0f80?auto=format&fit=crop&q=80',
      heading: 'The Natural Gold of Assam',
      assamese_subheading: 'অসমৰ প্ৰাকৃতিক সোণ',
      cta_text: 'Discover Muga',
      cta_link: '/collections/muga-silk'
    },
    {
      id: '2',
      image_url: 'https://images.unsplash.com/photo-1624448660424-601d017cc0e6?auto=format&fit=crop&q=80',
      heading: 'Assamese Heritage Jewellery',
      assamese_subheading: 'অসমীয়া গহনাৰ ঐতিহ্য',
      cta_text: 'Shop Collection',
      cta_link: '/jewellery'
    }
  ]
}

interface SiteSettingsContextType {
  settings: SiteSettings
  isLoading: boolean
}

export const SiteSettingsContext = createContext<SiteSettingsContextType>({
  settings: defaultSettings,
  isLoading: true,
})

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchSettings() {
      try {
        const { data, error } = await supabase
          .from('site_settings')
          .select('*')
          .limit(1)
        
        if (data && data.length > 0 && !error) {
          const settingsData = data[0]
          // console.log('Site Settings Fetched:', settingsData)
          setSettings(prev => ({ 
            ...prev, 
            ...settingsData,
            hero_slides: settingsData.hero_slides || prev.hero_slides 
          }))
          
          // Debug check for missing columns
          const cols = Object.keys(settingsData)
          if (!cols.includes('logo_url')) {
            console.warn('CRITICAL: logo_url column is missing in site_settings table. Please run the SQL migration in Supabase.')
          }
        } else if (error) {
          console.error('Supabase Error details:', {
            message: error.message,
            details: error.details,
            hint: error.hint,
            code: error.code
          })
        } else if (!data || data.length === 0) {
          console.warn('No site settings found in database. Using defaults.')
        }
      } catch (error) {
        console.error('Error fetching site settings:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchSettings()
  }, [])

  return (
    <SiteSettingsContext.Provider value={{ settings, isLoading }}>
      {children}
    </SiteSettingsContext.Provider>
  )
}
