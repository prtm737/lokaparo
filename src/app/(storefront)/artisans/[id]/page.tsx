import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { ProductCard } from '@/components/storefront/ProductCard'

export const revalidate = 3600

export async function generateMetadata({ params }: { params: { id: string } }) {
  const { data } = await supabase.from('artisans').select('name, short_bio').eq('id', params.id).single()
  if (!data) return { title: 'Artisan Not Found' }
  return {
    title: `${data.name} | Lokaparo Artisans`,
    description: data.short_bio || `Meet ${data.name}, an artisan at Lokaparo.`
  }
}

export default async function ArtisanProfilePage({ params }: { params: { id: string } }) {
  const { data: artisan } = await supabase
    .from('artisans')
    .select('*')
    .eq('id', params.id)
    .single()

  if (!artisan) notFound()

  // Fetch products by this artisan
  const { data: productsData } = await supabase
    .from('product_artisans')
    .select('products(*, product_images(image_url))')
    .eq('artisan_id', params.id)
    .eq('products.status', 'active')

  const products = productsData?.map((p: any) => ({
    ...p.products,
    image_url: p.products.product_images?.[0]?.image_url || 'https://via.placeholder.com/600x800?text=Lokaparo',
    hover_image_url: p.products.product_images?.[1]?.image_url
  })) || []

  return (
    <div className="pt-[58px] md:pt-[80px]">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] bg-[#111] overflow-hidden flex items-center justify-center">
        <Image 
          src={artisan.photo_url || 'https://images.unsplash.com/photo-1605814521876-0f339cf0b0ea?auto=format&fit=crop&q=80'} 
          alt={artisan.name} 
          fill 
          className="object-cover opacity-50 mix-blend-overlay"
          priority
        />
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <span className="block font-assamese text-muga-gold text-[16px] md:text-[20px] mb-4">
            {artisan.assamese_name}
          </span>
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 leading-tight">
            {artisan.name}
          </h1>
          <div className="font-sans text-[13px] uppercase tracking-widest text-white/80 flex items-center justify-center gap-4 flex-wrap">
            <span>{artisan.craft_specialty}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gamusa-red" />
            <span>{artisan.region}</span>
            {artisan.years_experience && (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-gamusa-red" />
                <span>{artisan.years_experience} Years Experience</span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-6">The Artisan's Journey</h2>
          <div className="w-12 h-[2px] bg-gamusa-red mx-auto"></div>
        </div>
        
        <div className="prose prose-lg mx-auto font-sans text-text-secondary leading-relaxed">
          {artisan.long_story ? (
            artisan.long_story.split('\n').map((paragraph: string, i: number) => (
              paragraph.trim() && <p key={i} className="mb-6">{paragraph}</p>
            ))
          ) : (
            <p className="text-center italic">{artisan.short_bio || 'Artisan story coming soon.'}</p>
          )}
        </div>
      </section>

      {/* Artisan Products */}
      {products.length > 0 && (
        <section className="py-24 bg-page-secondary px-6 md:px-16">
          <div className="max-w-[1440px] mx-auto">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-text-primary mb-2">Creations by {artisan.name.split(' ')[0]}</h2>
                <p className="font-sans text-[15px] text-text-secondary">Woven with tradition and mastery.</p>
              </div>
              <Link href="/collections" className="hidden md:inline-block font-sans text-[13px] uppercase tracking-widest text-gamusa-red hover:underline">
                View All Collections
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  )
}
