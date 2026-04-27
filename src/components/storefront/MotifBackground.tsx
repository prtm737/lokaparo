'use client'

import { cn } from '@/lib/utils'

export function MotifBackground({ className }: { className?: string }) {
  return (
    <div 
      className={cn("absolute inset-0 pointer-events-none z-0 opacity-[0.03]", className)}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M24 0L48 24L24 48L0 24L24 0ZM24 4.8L4.8 24L24 43.2L43.2 24L24 4.8Z' fill='%23C0392B'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat'
      }}
    />
  )
}
