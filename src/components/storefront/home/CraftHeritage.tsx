'use client'

import { motion } from 'framer-motion'
import { Sparkles, Leaf, Clock, Users } from 'lucide-react'
import { useSiteSettings } from '@/hooks/useSiteSettings'

export function CraftHeritage() {
  const { settings } = useSiteSettings()
  const features = [
    {
      title: 'Handcrafted Quality',
      description: 'Every piece is a labor of love, handcrafted by skilled artisans using age-old techniques.',
      icon: <Sparkles className="w-8 h-8 text-muga-gold" />,
      bg: 'bg-[#FDFCFB]'
    },
    {
      title: 'Sustainable Fashion',
      description: 'We prioritize eco-friendly materials and ethical production processes for a better future.',
      icon: <Leaf className="w-8 h-8 text-muga-gold" />,
      bg: 'bg-[#F3EDE3]'
    },
    {
      title: 'Timeless Design',
      description: 'Our designs are timeless, versatile, and perfect for every occasion and generation.',
      icon: <Clock className="w-8 h-8 text-muga-gold" />,
      bg: 'bg-[#FAF7F2]'
    },
    {
      title: 'Support Artisans',
      description: 'By choosing us, you support local weaving clusters and help preserve our rich heritage.',
      icon: <Users className="w-8 h-8 text-muga-gold" />,
      bg: 'bg-[#FDECEA]'
    }
  ]

  return (
    <section className="py-32 bg-[#F9F6F1]">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="heading-section text-text-primary mb-6">
            {settings.craft_heritage_heading || "Why Choose Lokaparo?"}
          </h2>
          <p className="text-text-secondary text-lg">
             {settings.craft_heritage_tagline || "We combine traditional craftsmanship with contemporary aesthetics to bring you the finest Assamese heritage."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -10 }}
              className={`${feature.bg} p-10 rounded-2xl shadow-sm border border-neutral-border-default hover:shadow-xl transition-all duration-500 group text-center`}
            >
              <motion.div 
                animate={{ 
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.5
                }}
                className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-8 shadow-sm group-hover:bg-muga-gold group-hover:text-white transition-all duration-500"
              >
                {feature.icon}
              </motion.div>
              <h3 className="heading-card mb-4 text-text-primary">{feature.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
