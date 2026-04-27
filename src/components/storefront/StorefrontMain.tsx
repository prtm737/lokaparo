'use client'

import { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

export function StorefrontMain({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const isCheckout = pathname === '/checkout'

  return (
    <main className={cn(
      "flex-1",
      !isHome && "pt-[100px] md:pt-[140px]"
    )}>
      {children}
    </main>
  )
}
