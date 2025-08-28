import React from "react";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        // Orange variants
        orange:
          "border-transparent bg-orange-500 text-white hover:bg-orange-600 active:bg-orange-700",
        orangeOutline:
          " text-gray-600 bg-transparent hover:bg-orange-50 hover:border-orange-500 active:bg-orange-100",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  }
)

function Badge({ className, variant, onClick, ...props }) {
  return (
    <div 
      className={cn(badgeVariants({ variant }), className)} 
      onClick={onClick}
      {...props} 
    />
  )
}

export { Badge, badgeVariants };