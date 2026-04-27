'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { 
  LayoutDashboard, ShoppingBag, Package, Users, Settings, 
  LogOut, Menu, X, Tag, Image as ImageIcon, Sparkles, Sliders, User, Instagram, Mail
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/components/providers/AuthProvider'
import { supabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    if (!isLoading && isAdmin === null) {
      if (!user) {
        router.push('/login?redirect=/dashboard')
      } else {
        supabase.from('profiles').select('role').eq('id', user.id).single()
          .then(({ data }) => {
            if (data?.role === 'admin') {
              setIsAdmin(true)
            } else {
              setIsAdmin(false)
              router.push('/')
            }
          })
      }
    }
  }, [user, isLoading, router, isAdmin])

  if (isLoading || isAdmin === null) return <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2]">
    <div className="w-12 h-12 border-4 border-muga-gold border-t-transparent rounded-full animate-spin"></div>
  </div>
  
  if (isAdmin === false) return null

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Hero Slides', href: '/admin/hero-slides', icon: Sliders },
    { name: 'Orders', href: '/admin/orders', icon: ShoppingBag },
    { name: 'Products', href: '/admin/products', icon: Package },
    { name: 'Categories', href: '/admin/categories', icon: Tag },
    { name: 'Media', href: '/admin/media', icon: ImageIcon },
    { name: 'Customers', href: '/admin/customers', icon: Users },
    { name: 'Social Feed', href: '/admin/social', icon: Instagram },
    { name: 'Subscribers', href: '/admin/subscribers', icon: Mail },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ]

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 w-full h-20 bg-white border-b border-neutral-divider z-50 flex items-center justify-between px-6">
        <Link href="/dashboard" className="font-serif text-2xl font-bold tracking-tight text-text-primary">
          <span className="text-muga-gold">Loka</span>paro
        </Link>
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 bg-page-bg rounded-xl">
          <Menu size={24} />
        </button>
      </div>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[60] lg:hidden backdrop-blur-sm" 
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-[70] w-72 bg-text-primary text-white flex flex-col transition-all duration-500 ease-out lg:static lg:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-10 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <Link href="/dashboard" className="font-serif text-3xl font-bold tracking-tight">
              <span className="text-muga-gold">Loka</span>paro
            </Link>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
              <X size={20} />
            </button>
          </div>
          <span className="text-[10px] uppercase tracking-[0.3em] font-sans text-white/40">Heritage Console</span>
        </div>

        <nav className="flex-1 px-6 space-y-2 overflow-y-auto hide-scrollbar">
          {navItems.map(item => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 px-5 py-4 rounded-2xl font-sans text-[13px] font-medium uppercase tracking-[0.15em] transition-all duration-300 group",
                  isActive 
                    ? "bg-muga-gold text-text-primary shadow-xl shadow-muga-gold/20" 
                    : "text-white/40 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon size={20} className={isActive ? "text-text-primary" : "text-muga-gold/60 group-hover:text-muga-gold group-hover:scale-110 transition-all duration-300"} />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-8 border-t border-white/5">
          <div className="bg-white/5 rounded-2xl p-6 mb-6">
             <div className="flex items-center gap-3 mb-1">
                <Sparkles size={14} className="text-muga-gold" />
                <span className="text-[10px] uppercase tracking-widest text-white/60 font-bold">Heritage Status</span>
             </div>
             <p className="text-[12px] text-white/90 font-medium italic">Crafting new stories...</p>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-sans text-[13px] font-medium uppercase tracking-[0.15em] text-white/40 hover:bg-gamusa-red hover:text-white transition-all shadow-hover"
          >
            <LogOut size={20} />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 pt-20 lg:pt-0 overflow-hidden">
        {/* Top Header (Desktop) */}
        <header className="hidden lg:flex h-24 bg-white/80 backdrop-blur-md border-b border-neutral-divider items-center justify-between px-10 shrink-0 sticky top-0 z-40">
          <div className="flex flex-col">
            <h2 className="font-serif text-3xl font-bold text-text-primary capitalize">
              {pathname.split('/').filter(Boolean).pop()?.replace('-', ' ') || 'Overview'}
            </h2>
            <div className="flex items-center gap-2 mt-1">
               <div className="w-1.5 h-1.5 rounded-full bg-muga-gold animate-pulse" />
               <p className="text-[10px] text-text-secondary uppercase tracking-[0.2em] font-bold font-sans">Handcrafted Console</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
               <span className="font-sans text-[14px] font-bold text-text-primary">{user?.email?.split('@')[0]}</span>
               <span className="text-[11px] text-gamusa-red uppercase tracking-widest font-bold">Super Admin</span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-page-secondary border border-muga-gold/20 flex items-center justify-center text-muga-gold shadow-inner">
               <User size={24} />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-[#FDFCFB] p-6 md:p-10">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
