import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center border-2 border-transparent font-mono font-bold uppercase tracking-wider whitespace-nowrap transition-[translate,box-shadow,background-color,color] select-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "poster-press bg-primary text-primary-foreground hard-shadow-sm shadow-white",
        accent:
          "poster-press bg-accent text-accent-foreground hard-shadow-sm shadow-poster-yellow",
        outline:
          "border-input bg-secondary text-secondary-foreground hover:border-foreground aria-expanded:border-foreground",
        ghost:
          "hover:bg-primary hover:text-primary-foreground aria-expanded:bg-primary aria-expanded:text-primary-foreground",
        destructive:
          "poster-press bg-destructive text-black hard-shadow-sm shadow-white",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 gap-2 px-5 text-xs",
        sm: "h-9 gap-1.5 px-3 text-xs",
        lg: "h-13 gap-2.5 px-7 text-xs",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
