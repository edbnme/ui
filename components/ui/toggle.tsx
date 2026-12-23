"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Pressed like a Button, joined segments included. In forced colors the
// tokens become system colours, so "on" holds under the pointer too, and the
// browser's own backing behind the label is off, since it would hide it.
const toggleVariants = cva(
  "group/toggle inline-flex items-center justify-center rounded-control border border-transparent text-body whitespace-nowrap select-none transition-[color,background-color,opacity,scale] duration-(--motion-duration-hover) active:duration-(--motion-duration-press) ease-(--motion-ease-out) [--press-scale:.97] in-data-[slot=button-group]:[--press-scale:1] active:not-aria-[haspopup]:scale-(--press-scale) in-data-[slot=button-group]:active:not-aria-[haspopup]:opacity-80 motion-reduce:transition-[color,background-color,opacity] motion-reduce:[--press-scale:1] motion-reduce:active:not-aria-[haspopup]:opacity-80 pointer-coarse:min-h-control-touch pointer-coarse:min-w-control-touch outline-none text-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/[.04] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-pressed:bg-primary data-pressed:text-primary-foreground [@media(hover:hover)_and_(pointer:fine)]:data-pressed:hover:bg-primary/90 [@media(hover:hover)_and_(pointer:fine)]:data-pressed:hover:text-primary-foreground forced-colors:data-pressed:forced-color-adjust-none forced-colors:data-pressed:[--primary:Highlight] forced-colors:data-pressed:[--primary-foreground:HighlightText] forced-colors:data-pressed:[--ring:CanvasText] dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "bg-foreground/[.04] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/[.07]",
      },
      size: {
        default:
          "h-control min-w-control gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
        sm: "h-control-sm min-w-control-sm gap-1 rounded-control-sm px-2 text-small has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-control-lg min-w-control-lg gap-2 px-3 has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
