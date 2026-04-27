import { ReactNode } from 'react'
import { Header } from '@/components/storefront/Header'
import { Footer } from '@/components/storefront/Footer'
import { CartDrawer } from '@/components/storefront/CartDrawer'

import { StorefrontMain } from '@/components/storefront/StorefrontMain'
 
export default function StorefrontLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <StorefrontMain>
        {children}
      </StorefrontMain>
      <Footer />
      <CartDrawer />
    </div>
  )
}
