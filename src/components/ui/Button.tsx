'use client'

import { forwardRef } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg' | 'icon'
  isLoading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    const baseStyles = 'relative inline-flex items-center justify-center font-sans uppercase tracking-[0.12em] text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gamusa-red focus-visible:ring-offset-2 overflow-hidden disabled:opacity-50 disabled:pointer-events-none'
    
    const variants = {
      primary: 'bg-gamusa-red text-white hover:bg-gamusa-red-hover',
      secondary: 'bg-muga-gold text-white hover:bg-muga-gold-deep',
      outline: 'border border-neutral-border-default text-text-primary hover:border-gamusa-border hover:text-gamusa-red',
      ghost: 'text-text-primary hover:bg-page-secondary hover:text-gamusa-red',
    }
    
    const sizes = {
      sm: 'h-9 px-4',
      md: 'h-11 px-6',
      lg: 'h-14 px-8 text-[14px]',
      icon: 'h-11 w-11',
    }

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.96 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {variant === 'primary' && (
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent hover:animate-shimmer" />
        )}
        <span className={cn('relative z-10 flex items-center gap-2', isLoading && 'opacity-0')}>
          {children as React.ReactNode}
        </span>
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
          </div>
        )}
      </motion.button>
    )
  }
)
Button.displayName = 'Button'
