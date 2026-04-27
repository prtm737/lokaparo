import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'gamusa' | 'muga' | 'handcrafted' | 'default'
}

export function Badge({ className, variant = 'default', children, ...props }: BadgeProps) {
  const variants = {
    default: 'bg-page-secondary text-text-primary',
    gamusa: 'bg-gamusa-red text-white',
    muga: 'bg-muga-sheen text-muga-gold-deep font-medium',
    handcrafted: 'bg-[#8B6F47] text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.15)]',
  }

  return (
    <span
      className={cn(
        "relative overflow-hidden inline-flex items-center px-2.5 py-0.5 text-[10px] md:text-xs font-sans tracking-[0.12em] uppercase font-medium rounded-sm",
        variants[variant],
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </span>
  )
}
