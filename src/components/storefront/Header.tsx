'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag, Heart, Search, User, Instagram, Facebook } from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { cn } from '@/lib/utils'
import { SearchOverlay } from './SearchOverlay'
import { SafeImage } from '@/components/ui/SafeImage'
import { AnnouncementBar } from './AnnouncementBar'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const pathname = usePathname()
  const { itemCount, setIsCartOpen } = useCart()
  const { settings } = useSiteSettings()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isHome = pathname === '/'

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled ? "bg-white/80 backdrop-blur-lg shadow-sm" : "bg-transparent"
        )}
      >
        <AnnouncementBar />
        <div className="container-custom py-3 md:py-6">
          <div className="flex items-center justify-between relative">
            {/* Left: Nav (Desktop) / Logo (Mobile) */}
            <div className="flex items-center gap-4 lg:gap-10">
              <Link href="/" className="lg:hidden">
                <div className="relative h-10 w-28">
                  <SafeImage 
                    src={(isHome && !isScrolled && settings.logo_inverted_url) ? settings.logo_inverted_url : (settings.logo_url || settings.logo_inverted_url as string)} 
                    alt={settings.site_name} 
                    fill 
                    className="object-contain object-left" 
                    priority
                    noBackground
                  />
                </div>
              </Link>

              <nav className="hidden lg:flex items-center gap-10">
                {['Home', 'Shop', 'About', 'Contact'].map((item) => (
                  <Link 
                    key={item}
                    href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className={cn(
                      "font-sans text-[13px] font-medium uppercase tracking-[0.2em] hover:text-muga-gold transition-colors",
                      isScrolled || !isHome ? "text-text-primary" : "text-white drop-shadow-md"
                    )}
                  >
                    {item}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Center: Logo (Desktop Only) */}
            <Link href="/" className="hidden lg:block absolute left-1/2 -translate-x-1/2">
              <div className="flex flex-col items-center">
                {settings.logo_url || settings.logo_inverted_url ? (
                  <div className="relative h-14 w-40">
                    <SafeImage 
                      src={(isHome && !isScrolled && settings.logo_inverted_url) ? settings.logo_inverted_url : (settings.logo_url || settings.logo_inverted_url as string)} 
                      alt={settings.site_name} 
                      fill 
                      className="object-contain" 
                      priority
                      noBackground
                    />
                  </div>
                ) : (
                  <span className={cn(
                    "font-serif text-4xl font-bold tracking-tight",
                    isScrolled || !isHome ? "text-text-primary" : "text-white drop-shadow-md"
                  )}>
                    {settings.site_name}
                  </span>
                )}
              </div>
            </Link>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 md:gap-8">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-text-primary hover:text-muga-gold transition-colors"
              >
                <Search size={20} strokeWidth={1.5} />
              </button>
              <Link href="/account" className="hidden md:block p-2 text-text-primary hover:text-muga-gold transition-colors">
                <User size={22} strokeWidth={1.5} />
              </Link>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-text-primary hover:text-muga-gold transition-colors relative group"
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                {itemCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-gamusa-red text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                    {itemCount}
                  </span>
                )}
              </button>
              <button 
                className="lg:hidden p-2 text-text-primary"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-white flex flex-col"
          >
            <div className="p-6 flex items-center justify-between border-b bg-white">
              <span className="font-serif text-2xl font-bold text-text-primary">{settings.site_name}</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-text-primary"><X size={28} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 bg-white">
              <nav className="flex flex-col gap-8">
                {['Home', 'Shop', 'Collections', 'About', 'Contact'].map((item) => (
                  <Link 
                    key={item} 
                    href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-4xl font-serif text-text-primary hover:text-muga-gold transition-colors"
                  >
                    {item}
                  </Link>
                ))}
              </nav>
            </div>
             <div className="p-8 border-t flex gap-6 bg-white">
                <a href="#" className="w-12 h-12 rounded-full border border-neutral-border-default flex items-center justify-center hover:bg-muga-gold hover:text-white transition-all text-text-primary">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full border border-neutral-border-default flex items-center justify-center hover:bg-muga-gold hover:text-white transition-all text-text-primary">
                  <Facebook size={20} />
                </a>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  )
}
