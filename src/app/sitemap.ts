import { MetadataRoute } from 'next'
import { supabase } from '@/lib/supabase'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://lokaparo.com'

  // Fetch dynamic content
  const { data: products } = await supabase.from('products').select('slug, updated_at').eq('status', 'active')
  const { data: categories } = await supabase.from('categories').select('slug')
  const { data: artisans } = await supabase.from('artisans').select('id, updated_at')

  const productUrls = (products || []).map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: product.updated_at ? new Date(product.updated_at) : new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const categoryUrls = (categories || []).map((category) => ({
    url: `${baseUrl}/collections/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))
  
  const artisanUrls = (artisans || []).map((artisan) => ({
    url: `${baseUrl}/artisans/${artisan.id}`,
    lastModified: artisan.updated_at ? new Date(artisan.updated_at) : new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const routes = [
    '',
    '/about',
    '/shop',
    '/jewellery',
    '/clothing',
    '/contact',
    '/faq',
    '/shipping-and-returns',
    '/privacy-policy',
    '/terms-and-conditions'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  return [...routes, ...categoryUrls, ...productUrls, ...artisanUrls]
}
