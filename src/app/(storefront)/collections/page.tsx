import { supabase } from '@/lib/supabase'
import { ProductListing } from '@/components/storefront/ProductListing'

export const revalidate = 60

export default async function ShopAllPage() {
  const { data } = await supabase
    .from('products')
    .select(`*, product_images(image_url)`)
    .eq('status', 'active')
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
      <div className="w-full bg-page-secondary py-16 md:py-24 px-6 text-center">
        <h1 className="heading-hero text-text-primary mb-4">Shop All Collections</h1>
        <p className="font-sans text-[15px] text-text-secondary max-w-2xl mx-auto leading-relaxed">
          Discover our entire range of handwoven silks and heritage jewelry.
        </p>
      </div>
      <ProductListing initialProducts={formatted} />
    </>
  )
}
