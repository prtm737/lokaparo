import { notFound } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { ProductListing } from '@/components/storefront/ProductListing'

export const revalidate = 60

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const { data: category } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .single()

  if (!category) return notFound()

  const { data } = await supabase
    .from('products')
    .select(`*, product_images(image_url)`)
    .eq('status', 'active')
    .eq('category_id', category.id)
    .order('created_at', { ascending: false })
    .limit(12)

  const formatted = (data || []).map(p => ({
    ...p,
    image_url: p.product_images?.[0]?.image_url || 'https://via.placeholder.com/600x800?text=Lokaparo',
    hover_image_url: p.product_images?.[1]?.image_url,
    badges: p.tags?.filter((t: string) => ['new', 'best-seller', 'handcrafted'].includes(t)) || []
  }))

  return (
    <>
      <div 
        className="w-full py-24 md:py-32 px-6 text-center relative overflow-hidden flex flex-col items-center justify-center min-h-[300px] bg-page-secondary"
      >
        {category.image_url && (
          <>
            <div className="absolute inset-0 z-0">
              <img src={category.image_url} alt={category.name} className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-black/40 z-10" />
          </>
        )}
        <div className={`relative z-20 ${category.image_url ? 'text-white' : 'text-text-primary'}`}>
          <h1 className="heading-hero mb-4">{category.name}</h1>
          {category.description && (
            <p className="font-sans text-[15px] max-w-2xl mx-auto leading-relaxed opacity-90">
              {category.description}
            </p>
          )}
        </div>
      </div>
      <ProductListing initialProducts={formatted} categoryId={category.id} />
    </>
  )
}
