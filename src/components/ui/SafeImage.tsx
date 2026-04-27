'use client'

import { useState, useEffect } from 'react'
import Image, { ImageProps } from 'next/image'
import { cn } from '@/lib/utils'

interface SafeImageProps extends Omit<ImageProps, 'src'> {
  src?: string | null
  fallbackSrc?: string
  noBackground?: boolean
}

export function SafeImage({ 
  src, 
  fallbackSrc = '/placeholder-hero.png', 
  className,
  alt,
  noBackground = false,
  ...props 
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState<string>(fallbackSrc)
  const [error, setError] = useState(false)
  const isFill = props.fill

  useEffect(() => {
    if (src) {
      setImgSrc(src)
      setError(false)
    } else {
      setImgSrc(fallbackSrc)
    }
  }, [src, fallbackSrc])

  return (
    <div className={cn(
      "relative overflow-hidden", 
      !noBackground && "bg-[#EAE4D9]",
      isFill ? "absolute inset-0" : "w-full h-full",
      className
    )}>
      <Image
        width={!props.fill && !props.width ? 800 : undefined}
        height={!props.fill && !props.height ? 1000 : undefined}
        {...props}
        src={imgSrc}
        alt={alt || ''}
        className={cn(
          "transition-all duration-1000 ease-in-out object-cover",
          error ? "scale-105 opacity-50 grayscale" : "scale-100 opacity-100 grayscale-0",
          className
        )}
        onError={() => {
          setError(true)
          setImgSrc(fallbackSrc)
        }}
      />
      {error && !src && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/5 animate-pulse">
           <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-primary/20">Lokaparo Heritage</span>
        </div>
      )}
    </div>
  )
}
