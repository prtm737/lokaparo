'use client'

import { motion } from 'framer-motion'
import { Sparkles, MapPin, Heart, ShieldCheck, Leaf, Star, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { SafeImage } from '@/components/ui/SafeImage'
import { useSiteSettings } from '@/hooks/useSiteSettings'

export default function AboutPage() {
  const { settings } = useSiteSettings()
  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } as any
  }

  const values = [
    { icon: ShieldCheck, title: "Authenticity", desc: "Every piece is a genuine reflection of Assamese heritage, verified for its artisanal roots." },
    { icon: Sparkles, title: "Craftsmanship", desc: "We celebrate the mastery of human hands over machine precision in every weave and weld." },
    { icon: Leaf, title: "Sustainability", desc: "Ethically sourced materials and small-batch production to protect our environment and traditions." },
    { icon: Heart, title: "Cultural Pride", desc: "Carrying the spirit of Assam in every design, from traditional motifs to modern silhouettes." }
  ]

  return (
    <div className="bg-page-bg min-h-screen overflow-x-hidden">

      {/* 1. Hero Section with Parallax */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <SafeImage
            src={settings.about_hero_image_url || "/brain/a021626c-0270-4031-b7d0-c8e771751567/assamese_heritage_portrait_1777028237292.png"}
            alt="Assamese Woman in Traditional Jewelry"
            className="object-cover opacity-60"
            fill
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-page-bg/0 via-page-bg/40 to-page-bg" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gamusa-red text-[13px] font-bold uppercase tracking-[0.4em] mb-6 block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-block"
              >
                Est. in Azara, Guwahati
              </motion.span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-text-primary mb-8 leading-[1.1]"
          >
            From Azara <br />
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-muga-gold italic"
            >
              to the World
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="font-sans text-lg md:text-xl text-text-secondary mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Timeless Assamese Craft Redefined, Where Tradition Becomes Style.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <Link href="/shop" className="group relative bg-text-primary text-white px-10 py-4 font-sans text-[13px] uppercase tracking-[0.2em] overflow-hidden inline-block transition-all shadow-xl hover:shadow-muga-gold/20">
              <span className="relative z-10">Explore Collection</span>
              <motion.div 
                className="absolute inset-0 bg-muga-gold"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              />
            </Link>
          </motion.div>
        </div>

        {/* Decorative Motif Animation */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20"
        >
          <svg width="80" height="80" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 0L35.8 24.2L60 30L35.8 35.8L30 60L24.2 35.8L0 30L24.2 24.2L30 0Z" fill="#C9973A" />
          </svg>
        </motion.div>
      </section>

      {/* 2. Brand Story with Scroll Animation */}
      <section className="py-24 px-6 md:py-40 bg-page-bg relative">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-2xl group"
          >
            <SafeImage
              src={settings.about_story_image_url || "/brain/a021626c-0270-4031-b7d0-c8e771751567/assamese_jewelry_detail_1777028250923.png"}
              alt="Detailed Assamese Jewellery"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              fill
            />
            <div className="absolute inset-0 border-[20px] border-page-bg/10 pointer-events-none group-hover:border-page-bg/20 transition-all duration-700" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              viewport={{ once: true }}
              className="h-1 bg-muga-gold mb-8" 
            />
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-text-primary leading-tight">
              Born from a passion for <br />
              <span className="text-muga-gold italic">Authentic Roots</span>
            </h2>
            <div className="font-sans text-lg text-text-secondary space-y-6 leading-relaxed">
              <p>
                At Lokaparo, we are committed to blending authenticity with modern aesthetics, so you can express your roots with pride and confidence.
              </p>
              <p>
                Born in Azara, Guwahati, Lokaparo is more than just a brand — it is a celebration of Assamese identity. We believe that tradition is not something to be left behind, but something to be worn, experienced, and shared.
              </p>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="italic font-serif text-2xl text-text-primary pt-10 border-t border-neutral-divider mt-8 relative"
              >
                <span className="text-muga-gold text-6xl absolute -top-4 -left-6 opacity-20">"</span>
                {settings.about_mission_tagline || 'Our purpose is not just to sell products, but to carry forward the heartbeat of Assam.'}
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Values Grid (Added Missing Section) */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <motion.div {...fadeIn} className="text-center mb-20">
            <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-6">Our Guiding Values</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">The principles that guide every weave, weld, and interaction at Lokaparo.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="p-10 bg-page-bg rounded-sm hover:shadow-xl transition-all group border border-transparent hover:border-muga-gold/20"
              >
                <div className="w-14 h-14 bg-white flex items-center justify-center rounded-full text-muga-gold mb-6 group-hover:bg-muga-gold group-hover:text-white transition-colors duration-500 shadow-sm">
                  <item.icon size={28} />
                </div>
                <h3 className="font-serif text-2xl text-text-primary mb-4">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Motif Animation */}
      <div className="py-24 bg-page-bg flex justify-center overflow-hidden">
        <motion.div 
          initial={{ x: "-100%" }}
          whileInView={{ x: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="flex gap-8"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => (
            <motion.div 
              key={i} 
              animate={{ rotate: 45 + (i * 90) }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
              className="w-10 h-10 border border-muga-gold/20" 
            />
          ))}
        </motion.div>
      </div>

    </div>
  )
}
