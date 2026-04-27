'use client'

import { Star } from 'lucide-react'

interface Review {
  id: string
  rating: number
  body: string
  created_at: string
  profiles?: {
    full_name: string
  }
}

export function ProductReviews({ reviews }: { reviews: Review[] }) {
  if (!reviews || reviews.length === 0) return null

  const avgRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
  
  const distribution = [5, 4, 3, 2, 1].map(stars => {
    const count = reviews.filter(r => Math.round(r.rating) === stars).length
    return { stars, count, percentage: (count / reviews.length) * 100 }
  })

  return (
    <div className="mt-24 pt-24 border-t border-neutral-divider max-w-[1440px] mx-auto w-full px-6 md:px-16 mb-24">
      <h2 className="heading-section text-text-primary mb-12">Customer Reviews</h2>
      
      <div className="flex flex-col md:flex-row gap-16">
        {/* Summary */}
        <div className="w-full md:w-1/3">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-serif text-5xl text-text-primary">{avgRating}</span>
            <div>
              <div className="flex gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < Math.round(Number(avgRating)) ? "text-muga-gold fill-muga-gold" : "text-neutral-skeleton fill-neutral-skeleton"} />
                ))}
              </div>
              <span className="font-sans text-[13px] text-text-secondary">Based on {reviews.length} reviews</span>
            </div>
          </div>
          
          <div className="space-y-3">
            {distribution.map(d => (
              <div key={d.stars} className="flex items-center gap-4">
                <div className="flex items-center gap-1 w-12 font-sans text-[13px] text-text-secondary">
                  <span>{d.stars}</span>
                  <Star size={12} className="text-muga-gold fill-muga-gold" />
                </div>
                <div className="flex-1 h-2 bg-neutral-skeleton rounded-full overflow-hidden">
                  <div className="h-full bg-muga-gold" style={{ width: `${d.percentage}%` }} />
                </div>
                <div className="w-8 text-right font-sans text-[13px] text-text-secondary">
                  {d.count}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Review List */}
        <div className="w-full md:w-2/3 space-y-8">
          {reviews.map(review => (
            <div key={review.id} className="pb-8 border-b border-neutral-divider last:border-0">
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={i < Math.round(review.rating) ? "text-muga-gold fill-muga-gold" : "text-neutral-skeleton fill-neutral-skeleton"} />
                  ))}
                </div>
                <span className="font-sans text-[12px] text-text-secondary">
                  {new Date(review.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
              <h4 className="font-sans font-medium text-[15px] text-text-primary mb-2">
                {review.profiles?.full_name || 'Verified Customer'}
              </h4>
              <p className="font-sans text-[15px] text-text-secondary leading-relaxed">
                {review.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
