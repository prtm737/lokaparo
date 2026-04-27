import { Metadata } from 'next'
import { supabase } from '@/lib/supabase'
import { ProductCard } from '@/components/storefront/ProductCard'
import { Header } from '@/components/storefront/Header'
import { Footer } from '@/components/storefront/Footer'

export const metadata: Metadata = {
  title: 'Shop All | Lokaparo',
  description: 'Explore our full collection of handcrafted Assamese heritage textiles and jewelry.',
}

export const revalidate = 60

export default async function ShopPage() {
  const [
    { data: products },
    { data: categories },
    { data: settings }
  ] = await Promise.all([
    supabase.from('products').select(`*, product_images(image_url)`).eq('status', 'active').order('created_at', { ascending: false }),
    supabase.from('categories').select('*').order('sort_order'),
    supabase.from('site_settings').select('*').single()
  ])

  const formattedProducts = (products || []).map(p => ({
    ...p,
    image_url: p.product_images?.[0]?.image_url || '/clothing.png',
    hover_image_url: p.product_images?.[1]?.image_url,
    badges: p.tags?.filter((t: string) => ['new', 'best-seller', 'handcrafted'].includes(t)) || []
  }))

  return (
    <div className="bg-[#FDFCFB] min-h-screen pb-20">
      <div className="container-custom">
        <header className="mb-20 text-center max-w-2xl mx-auto pt-16 md:pt-24">
          <span className="label-caps mb-4 block">The Heritage Collection</span>
          <h1 className="heading-section text-5xl mb-6">{settings?.shop_hero_heading || 'Woven Stories'}</h1>
          <p className="text-text-secondary text-lg">
            {settings?.shop_hero_tagline || 'Discover pieces that bridge centuries of Assamese craftsmanship with contemporary elegance.'}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {formattedProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        {formattedProducts.length === 0 && (
          <div className="text-center py-40 border-2 border-dashed border-neutral-divider rounded-[40px]">
             <p className="text-text-secondary font-serif text-2xl italic">Our artisans are busy weaving new magic... check back soon.</p>
          </div>
        )}
      </div>
    </div>
  )
}
