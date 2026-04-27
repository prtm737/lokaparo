'use client'

import { MessageCircle } from 'lucide-react'
import { useSiteSettings } from '@/hooks/useSiteSettings'

export function WhatsAppButton() {
  const { settings } = useSiteSettings()
  
  if (!settings.whatsapp_number) return null

  // Clean the number
  const cleanNumber = settings.whatsapp_number.replace(/[^0-9]/g, '')
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=Hi Lokaparo, I'm interested in your collections.`

  return (
    <a 
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={28} fill="white" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-sans font-medium whitespace-nowrap">
        Chat with us
      </span>
    </a>
  )
}
