'use client'

import { useSiteSettings } from '@/hooks/useSiteSettings'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function AnnouncementBar() {
  const { settings } = useSiteSettings()
  const [isVisible, setIsVisible] = useState(true)

  if (!settings.announcement_bar_active || !settings.announcement_bar_text || !isVisible) {
    return null
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="w-full relative z-[60] overflow-hidden"
          style={{ backgroundColor: settings.announcement_bar_color || '#C0392B' }}
        >
          <div className="container-custom py-2 flex items-center justify-center relative min-h-[40px]">
            <p className="font-sans text-[11px] md:text-[12px] font-semibold text-white uppercase tracking-[0.2em] text-center px-10">
              {settings.announcement_bar_text}
              {settings.announcement_bar_link && (
                <a href={settings.announcement_bar_link} className="ml-3 underline decoration-white/40 hover:decoration-white transition-all underline-offset-4">
                  Shop Now
                </a>
              )}
            </p>
            <button 
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setIsVisible(false)
              }}
              className="absolute right-4 p-2 text-white/80 hover:text-white transition-colors rounded-full hover:bg-white/10"
              aria-label="Close announcement"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
