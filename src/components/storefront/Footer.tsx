'use client'

import Link from 'next/link'
import Image from 'next/image'
import { 
  Instagram, 
  Youtube, 
  Facebook,
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Clock 
} from 'lucide-react'
import { useSiteSettings } from '@/hooks/useSiteSettings'

export function Footer() {
  const { settings } = useSiteSettings()

  return (
    <footer className="bg-white border-t border-neutral-border-default">
      <div className="container-custom pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">
          {/* Brand Col */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-8">
              {settings.logo_url ? (
                <div className="relative h-12 w-40">
                  <Image src={settings.logo_url} alt={settings.site_name} fill className="object-contain" />
                </div>
              ) : (
                <span className="font-serif text-4xl tracking-tight text-text-primary font-bold">
                  {settings.site_name}
                </span>
              )}
            </Link>
            <p className="text-text-secondary text-lg leading-relaxed mb-10 max-w-sm">
              {settings.tagline || 'From Assam’s Heart to Your Heritage'}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#C0392B] transition-colors group">
                <Instagram className="w-5 h-5 text-[#EAE4D9] group-hover:text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#C0392B] transition-colors group">
                <Facebook className="w-5 h-5 text-[#EAE4D9] group-hover:text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#C0392B] transition-colors group">
                <Youtube className="w-5 h-5 text-[#EAE4D9] group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="label-caps text-text-primary mb-8">Menu</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-text-secondary hover:text-muga-gold transition-colors">Home</Link></li>
              <li><Link href="/collections" className="text-text-secondary hover:text-muga-gold transition-colors">Collections</Link></li>
              <li><Link href="/about" className="text-text-secondary hover:text-muga-gold transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="text-text-secondary hover:text-muga-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Operational Info */}
          <div className="lg:col-span-3">
            <h4 className="label-caps text-text-primary mb-8">Operational</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                 <div className="shrink-0 text-muga-gold"><Clock size={20} /></div>
                 <div>
                   <p className="text-sm font-bold text-text-primary mb-1 uppercase tracking-wider">Opening Hours</p>
                   <p className="text-text-secondary text-sm">Mon - Sat: 9:00 - 18:00</p>
                 </div>
              </li>
              <li className="flex gap-4">
                 <div className="shrink-0 text-muga-gold"><Phone size={20} /></div>
                 <div>
                   <p className="text-sm font-bold text-text-primary mb-1 uppercase tracking-wider">Contact Us</p>
                   <p className="text-text-secondary text-sm">{settings.whatsapp_number || '+91 69009 21879'}</p>
                 </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="label-caps text-text-primary mb-8">Newsletter</h4>
            <p className="text-text-secondary text-sm mb-6 leading-relaxed">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-page-bg border-none rounded-xl px-6 py-4 text-sm focus:ring-2 focus:ring-muga-gold transition-all outline-none"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-text-primary text-white px-4 rounded-lg hover:bg-muga-gold transition-colors">
                 <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-neutral-border-default flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-text-secondary text-[13px]">
             © {new Date().getFullYear()} {settings.site_name}. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <Link href="/privacy-policy" className="text-text-secondary text-[13px] hover:text-text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="text-text-secondary text-[13px] hover:text-text-primary transition-colors">Terms & Conditions</Link>
            <Link href="/shipping-policy" className="text-text-secondary text-[13px] hover:text-text-primary transition-colors">Shipping Policy</Link>
          </div>
          <div className="flex gap-3 grayscale opacity-60">
             <Image src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" width={40} height={25} />
             <Image src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" width={40} height={25} />
             <Image src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" width={40} height={25} />
          </div>
        </div>
      </div>
    </footer>
  )
}
