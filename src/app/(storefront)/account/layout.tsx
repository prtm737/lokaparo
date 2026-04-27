'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/components/providers/AuthProvider'
import { User, Package, Ruler, Heart, LogOut } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login?redirect=/account')
    }
  }, [user, isLoading, router])

  if (isLoading || !user) return <div className="min-h-screen py-32 text-center">Loading...</div>

  const navItems = [
    { name: 'Profile', href: '/account', icon: User },
    { name: 'Orders', href: '/account/orders', icon: Package },
    { name: 'Measurements', href: '/account/measurements', icon: Ruler },
    { name: 'Wishlist', href: '/account/wishlist', icon: Heart },
  ]

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="max-w-[1440px] mx-auto w-full px-6 md:px-16 py-12 md:py-24 flex flex-col md:flex-row gap-12">
      {/* Sidebar */}
      <div className="w-full md:w-64 shrink-0">
        <h1 className="font-serif text-3xl text-text-primary mb-8">My Account</h1>
        <nav className="flex flex-col gap-2">
          {navItems.map(item => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-sm font-sans text-[14px] uppercase tracking-widest transition-colors ${
                  isActive ? 'bg-gamusa-red/10 text-gamusa-red font-medium' : 'text-text-secondary hover:bg-page-secondary hover:text-gamusa-red'
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            )
          })}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-sm font-sans text-[14px] uppercase tracking-widest text-text-secondary hover:bg-page-secondary hover:text-gamusa-red transition-colors text-left mt-4 border-t border-neutral-divider"
          >
            <LogOut size={18} />
            Log Out
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {children}
      </div>
    </div>
  )
}
