import { Metadata } from 'next'
import { supabase } from '@/lib/supabase'

export async function generateMetadata(): Promise<Metadata> {
  const { data: settings } = await supabase.from('site_settings').select('*').single()
  
  return {
    title: settings?.meta_title || 'Lokaparo | Premium Assamese Heritage',
    description: settings?.meta_description || 'Handcrafted Muga Silk and traditional jewelry from Assam.',
    openGraph: {
      title: settings?.meta_title || 'Lokaparo',
      description: settings?.meta_description,
      images: settings?.og_image_url ? [settings.og_image_url] : []
    }
  }
}

import { HeroSection } from '@/components/storefront/home/HeroSection'
import { ShopByCollection } from '@/components/storefront/home/ShopByCollection'
import { PopularCollection } from '@/components/storefront/home/PopularCollection'
import { CraftHeritage } from '@/components/storefront/home/CraftHeritage'
import { InstagramFeed } from '@/components/storefront/home/InstagramFeed'
import { Newsletter } from '@/components/storefront/home/Newsletter'

export const revalidate = 60

export default async function HomePage() {
  // Fetch data concurrently
  const [
    { data: slides },
    { data: categories },
    { data: allProducts },
    { data: settings },
    { data: instaMedia }
  ] = await Promise.all([
    supabase.from('hero_slides').select('*').eq('is_active', true).order('sort_order'),
    supabase.from('categories').select('*').order('sort_order'),
    supabase.from('products').select(`*, product_images(image_url)`).eq('status', 'active').order('created_at', { ascending: false }),
    supabase.from('site_settings').select('*').single(),
    supabase.from('media').select('*').eq('bucket', 'instagram-feed').order('created_at', { ascending: false }).limit(12)
  ])

  // Format products
  const formattedProducts = (allProducts || []).map(p => ({
    ...p,
    image_url: p.product_images?.[0]?.image_url || 'https://via.placeholder.com/600x800?text=Lokaparo',
    hover_image_url: p.product_images?.[1]?.image_url,
    badges: p.tags?.filter((t: string) => ['new', 'best-seller', 'handcrafted'].includes(t)) || []
  }))

  return (
    <main>
      <HeroSection slides={slides || []} />
      
      <ShopByCollection categories={categories || []} />
      
      <CraftHeritage />
      
      <PopularCollection 
        categories={(categories || []).map(c => ({ id: c.id, name: c.name, slug: c.slug }))} 
        products={formattedProducts} 
      />
      
      <InstagramFeed />
      
      <Newsletter />
    </main>
  )
}
