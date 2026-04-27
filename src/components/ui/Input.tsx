'use client'

import { forwardRef, useState } from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, required, value, defaultValue, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false)
    const hasValue = (value !== undefined && value !== null && value !== '') || (defaultValue !== undefined && defaultValue !== null && defaultValue !== '')
    const { placeholder, onFocus, onBlur, ...rest } = props

    return (
      <div className={cn("relative w-full", className)}>
        <input
          ref={ref}
          value={value}
          defaultValue={defaultValue}
          placeholder={isFocused ? placeholder : ""}
          className={cn(
            "peer w-full h-14 px-4 pt-5 pb-1 bg-transparent border border-neutral-border-default rounded-md text-text-primary text-[15px] font-sans transition-all focus:outline-none focus:border-gamusa-red focus:ring-1 focus:ring-gamusa-red disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-gamusa-red focus:ring-gamusa-red"
          )}
          onFocus={(e) => {
            setIsFocused(true)
            onFocus?.(e)
          }}
          onBlur={(e) => {
            setIsFocused(false)
            onBlur?.(e)
          }}
          {...rest}
        />
        <label
          className={cn(
            "absolute left-4 top-4 text-text-secondary text-[15px] font-sans pointer-events-none transition-all duration-200",
            (isFocused || hasValue) && "top-2 text-[11px] text-text-primary",
            isFocused && "text-gamusa-red",
            error && "text-gamusa-red"
          )}
        >
          {label} {required && <span className="text-gamusa-red">*</span>}
        </label>
        {error && <p className="mt-1 text-[13px] text-gamusa-red font-sans">{error}</p>}
      </div>
    )
  }
)
Input.displayName = 'Input'
