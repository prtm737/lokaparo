'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function GamusaDivider({ className }: { className?: string }) {
  return (
    <motion.div 
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn("w-full h-2 flex overflow-hidden origin-center my-8 opacity-80", className)}
    >
      <div className="w-full h-full" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='8' viewBox='0 0 24 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12 0L16 4L12 8L8 4L12 0Z' fill='%23C0392B'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat-x',
        backgroundPosition: 'center',
        backgroundSize: '24px 8px'
      }} />
    </motion.div>
  )
}
