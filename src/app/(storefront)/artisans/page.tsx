import { supabase } from '@/lib/supabase'
import { ArtisanCard } from '@/components/storefront/ArtisanCard'

export const metadata = {
  title: 'Our Artisans | Lokaparo',
  description: 'Meet the master weavers and artisans behind Lokaparo\'s heritage collections.'
}

export const revalidate = 3600

export default async function ArtisansIndexPage() {
  const { data: artisans } = await supabase
    .from('artisans')
    .select('*')
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false })

  if (!artisans || artisans.length === 0) {
    return <div className="py-32 text-center text-text-secondary font-sans text-[15px]">No artisans found.</div>
  }

  return (
    <div className="pt-[58px] md:pt-[80px]">
      <section className="py-16 md:py-24 bg-page-secondary text-center px-6">
        <h1 className="font-serif text-4xl md:text-5xl text-text-primary mb-6">The Hands That Weave History</h1>
        <p className="font-sans text-[16px] text-text-secondary max-w-2xl mx-auto">
          Every Lokaparo piece carries the legacy of its creator. Meet the master artisans of Assam who keep our centuries-old weaving traditions alive.
        </p>
      </section>
      
      <section className="py-16 md:py-24 max-w-[1440px] mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {artisans.map(artisan => (
            <ArtisanCard key={artisan.id} artisan={artisan} />
          ))}
        </div>
      </section>
    </div>
  )
}
