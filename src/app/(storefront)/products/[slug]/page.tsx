import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Star } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { formatINR } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'
import { Accordion, AccordionItem } from '@/components/ui/Accordion'
import { ProductGallery } from '@/components/storefront/product/ProductGallery'
import { ProductActions } from '@/components/storefront/product/ProductActions'
import { ProductReviews } from '@/components/storefront/product/ProductReviews'

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { data: product } = await supabase
    .from('products')
    .select('title, description')
    .eq('slug', slug)
    .single()

  if (!product) return { title: 'Product Not Found' }

  return {
    title: `${product.title} | Lokaparo`,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
    }
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { data: product } = await supabase
    .from('products')
    .select(`
      *,
      product_images(image_url, sort_order),
      product_variants(*)
    `)
    .eq('slug', slug)
    .single()

  if (!product) return notFound()

  const images = (product.product_images || []).sort((a: any, b: any) => a.sort_order - b.sort_order).map((img: any) => img.image_url)
  if (images.length === 0) images.push('https://via.placeholder.com/600x800?text=Lokaparo')

  const badges = product.tags?.filter((t: string) => ['new', 'best-seller', 'handcrafted', 'muga', 'gamusa'].includes(t)) || []

  const productDataForActions = {
    id: product.id,
    title: product.title,
    price: product.price,
    sale_price: product.sale_price,
    image_url: images[0],
    variants: product.product_variants || [],
    options_schema: product.options_schema || {},
    stock_quantity: product.stock_quantity || 0
  }

  const { data: reviews } = await supabase.from('reviews').select(`*, profiles(full_name)`).eq('product_id', product.id).eq('is_verified', true).order('created_at', { ascending: false })
  const avgRating = reviews && reviews.length > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : null

  return (
    <>
      <div className="max-w-[1440px] mx-auto w-full px-6 md:px-16 pb-12 md:pb-24">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 font-sans text-[12px] uppercase tracking-widest text-text-secondary mb-12">
          <Link href="/" className="hover:text-gamusa-red transition-colors">Home</Link>
          <span className="opacity-30">/</span>
          <Link href="/shop" className="hover:text-gamusa-red transition-colors">Shop</Link>
          <span className="opacity-30">/</span>
          <span className="text-text-primary">{product.title}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          {/* Left: Gallery (Stacked) */}
          <div className="w-full lg:w-[55%]">
            <ProductGallery images={images} />
          </div>

          {/* Right: Info (Sticky) */}
          <div className="w-full lg:w-[45%] lg:sticky lg:top-24 h-fit">
            <div className="flex flex-col">
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-text-secondary mb-2">Lokaparo Heritage</span>
              <h1 className="font-serif text-4xl md:text-5xl text-text-primary mb-4 leading-tight">{product.title}</h1>
              
              <div className="flex flex-col gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <span className="font-sans text-[13px] text-text-secondary">Product code :-</span>
                  <span className="font-sans text-[13px] font-medium text-text-primary">{product.sku}</span>
                </div>
                
                {avgRating && (
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={14} className={Number(avgRating) >= star ? "text-gamusa-red fill-gamusa-red" : "text-neutral-divider"} />
                      ))}
                    </div>
                    <span className="font-sans text-[13px] text-text-secondary">{reviews!.length} reviews</span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 mb-4">
                {product.sale_price ? (
                  <>
                    <span className="font-sans text-2xl font-medium text-gamusa-red">
                      {formatINR(product.sale_price)}
                    </span>
                    <span className="font-sans text-[16px] text-text-secondary line-through">
                      {formatINR(product.price)}
                    </span>
                    <Badge variant="gamusa" className="h-6 px-2 text-[10px]">Sale</Badge>
                  </>
                ) : (
                  <span className="font-sans text-2xl font-medium text-text-primary">
                    {formatINR(product.price)}
                  </span>
                )}
              </div>
              <p className="text-[12px] text-text-secondary mb-8">Taxes included. <span className="underline">Shipping</span> calculated at checkout.</p>

              <ProductActions product={productDataForActions} />

              {/* Accordions from Reference */}
              <div className="mt-12 border-t border-neutral-divider">
                <Accordion>
                  <AccordionItem title="About The Product">
                    <div className="space-y-4 py-2 font-sans text-[15px] text-text-secondary leading-relaxed">
                      <p>{product.description}</p>
                      {product.material && <p><strong>Material used :</strong> {product.material}</p>}
                      {product.craft_type && <p><strong>Craft technique :</strong> {product.craft_type}</p>}
                      {product.origin_region && <p><strong>Origin :</strong> {product.origin_region}</p>}
                    </div>
                  </AccordionItem>

                  <AccordionItem title="Shipping & Delivery">
                    <div className="space-y-4 py-2 font-sans text-[14px] text-text-secondary leading-relaxed">
                       <div className="flex gap-3">
                          <span className="text-muga-gold">🚚</span>
                          <p><strong>Standard Shipping:</strong> ₹99 (FREE on orders above ₹5,000). Estimated delivery time: 4-10 business days.</p>
                       </div>
                       <div className="flex gap-3">
                          <span className="text-muga-gold">⚡</span>
                          <p><strong>Priority Shipping:</strong> ₹299. Estimated delivery time: 3-5 business days. (Next Business Day Dispatch)</p>
                       </div>
                    </div>
                  </AccordionItem>

                  <AccordionItem title="Heritage Care">
                    <div className="space-y-3 py-2 font-sans text-[14px] text-text-secondary leading-relaxed">
                      <p>To preserve the longevity of your handcrafted item:</p>
                      <ul className="list-disc pl-5 space-y-2">
                        {product.care_instructions && product.care_instructions.length > 0 ? (
                          product.care_instructions.map((inst: string, i: number) => (
                            <li key={i}>{inst}</li>
                          ))
                        ) : (
                          <>
                            <li>Keep in a cool and dry place, away from direct sunlight.</li>
                            <li>Wipe gently with a clean dry cloth after each use.</li>
                            <li>Avoid contact with perfumes, moisturizers, or harsh chemicals.</li>
                          </>
                        )}
                      </ul>
                    </div>
                  </AccordionItem>

                  <AccordionItem title="Support">
                    <p className="py-2 text-text-secondary">If you have further questions, please feel free to <Link href="/contact" className="underline text-text-primary">Contact Us</Link>.</p>
                  </AccordionItem>
                </Accordion>
              </div>

              <div className="pt-8 flex items-center gap-2 text-text-secondary text-[12px] uppercase tracking-widest cursor-pointer hover:text-gamusa-red transition-colors">
                <span>Share</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {reviews && reviews.length > 0 && (
        <ProductReviews reviews={reviews} />
      )}
    </>
  )
}
