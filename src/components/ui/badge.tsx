import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-brand-800 text-brand-50 hover:bg-brand-700",
        secondary:
          "border-transparent bg-brand-700 text-brand-50 hover:bg-brand-600",
        destructive:
          "border-transparent bg-danger/20 text-danger hover:bg-danger/30",
        success:
          "border-transparent bg-success/20 text-success hover:bg-success/30",
        warning:
          "border-transparent bg-warning/20 text-warning hover:bg-warning/30",
        info:
          "border-transparent bg-info/20 text-info hover:bg-info/30",
        outline: "text-brand-50 border-brand-700",
        gold: "border-transparent bg-gold-500/20 text-gold-500 hover:bg-gold-500/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
