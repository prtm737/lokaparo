'use client'

import { useSiteSettings } from '@/hooks/useSiteSettings'

export function CustomScripts() {
  const { settings } = useSiteSettings()

  return (
    <>
      {settings.header_scripts && (
        <div dangerouslySetInnerHTML={{ __html: settings.header_scripts }} />
      )}
      {/* 
        Note: True scripts should usually be in Head, 
        but in App Router client components we use dangerouslySetInnerHTML 
        inside the body for dynamic settings-based scripts.
      */}
    </>
  )
}

export function FooterScripts() {
  const { settings } = useSiteSettings()

  return (
    <>
      {settings.footer_scripts && (
        <div dangerouslySetInnerHTML={{ __html: settings.footer_scripts }} />
      )}
    </>
  )
}
