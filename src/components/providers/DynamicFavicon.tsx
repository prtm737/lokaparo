'use client'

import { useEffect } from 'react'
import { useSiteSettings } from '@/hooks/useSiteSettings'

export function DynamicFavicon() {
  const { settings } = useSiteSettings()

  const faviconUrl = settings.favicon_url
  const siteName = settings.site_name
  const tagline = settings.tagline

  useEffect(() => {
    if (faviconUrl) {
      const link = document.querySelector("link[rel*='icon']") as HTMLLinkElement || document.createElement('link')
      link.type = 'image/x-icon'
      link.rel = 'shortcut icon'
      link.href = faviconUrl
      document.getElementsByTagName('head')[0].appendChild(link)
    }

    if (siteName) {
      document.title = `${siteName} | ${tagline || 'Heritage Heritage'}`
    }
  }, [faviconUrl, siteName, tagline])

  return null
}
