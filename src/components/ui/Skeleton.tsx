import { cn } from '@/lib/utils'

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-shimmer bg-[linear-gradient(110deg,#EDE7DF_8%,#F7F1EB_18%,#EDE7DF_33%)] bg-[length:200%_100%] rounded-md",
        className
      )}
      {...props}
    />
  )
}
