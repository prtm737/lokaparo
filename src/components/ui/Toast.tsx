'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

export type ToastType = 'success' | 'error' | 'info' | 'order-confirmed'

export interface ToastProps {
  id: string
  title: string
  message?: string
  type: ToastType
}

interface ToastContextType {
  toasts: ToastProps[]
  addToast: (toast: Omit<ToastProps, 'id'>) => void
  removeToast: (id: string) => void
}

export const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within ToastProvider')
  return context
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastProps[]>([])

  const addToast = (toast: Omit<ToastProps, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9)
    setToasts((prev) => [...prev, { ...toast, id }])
  }

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <ToastItem key={toast.id} toast={toast} onRemove={() => removeToast(toast.id)} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

function ToastItem({ toast, onRemove }: { toast: ToastProps; onRemove: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove()
    }, 3500)
    return () => clearTimeout(timer)
  }, [onRemove])

  const typeConfig = {
    success: { icon: CheckCircle, color: 'text-muga-gold', progressBg: 'bg-muga-gold' },
    error: { icon: AlertCircle, color: 'text-gamusa-red', progressBg: 'bg-gamusa-red' },
    info: { icon: Info, color: 'text-semantic-info', progressBg: 'bg-semantic-info' },
    'order-confirmed': { icon: CheckCircle, color: 'text-semantic-success', progressBg: 'bg-semantic-success' }
  }

  const config = typeConfig[toast.type]
  const Icon = config.icon

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 120 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 120 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="relative flex w-80 flex-col overflow-hidden rounded-md bg-card-bg shadow-card border border-neutral-border-default pointer-events-auto"
    >
      <div className="flex items-start gap-3 p-4">
        <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", config.color)} />
        <div className="flex-1">
          <h3 className="font-sans text-[14px] font-medium text-text-primary">{toast.title}</h3>
          {toast.message && <p className="mt-1 text-[13px] text-text-secondary">{toast.message}</p>}
        </div>
        <button onClick={onRemove} className="text-text-secondary hover:text-gamusa-red shrink-0">
          <X size={16} />
        </button>
      </div>
      <motion.div
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 3.5, ease: "linear" }}
        className={cn("h-1 w-full origin-left", config.progressBg)}
      />
    </motion.div>
  )
}
