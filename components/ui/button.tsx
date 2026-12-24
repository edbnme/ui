"use client"

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// The press lives in the class, so a link or a library's own element styled
// with buttonVariants() presses too. Joined segments would part from their
// neighbours if they shrank, so they dim instead, as every button does under
// reduced motion. A trigger that opens a popup holds still, since the popup
// is anchored to it.
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-control border border-transparent pointer-coarse:min-h-control-touch pointer-coarse:min-w-control-touch text-body whitespace-nowrap outline-none select-none transition-[color,background-color,opacity,scale] duration-(--motion-duration-hover) active:duration-(--motion-duration-press) ease-(--motion-ease-out) [--press-scale:.97] in-data-[slot=button-group]:[--press-scale:1] active:not-aria-[haspopup]:not-aria-disabled:scale-(--press-scale) in-data-[slot=button-group]:active:not-aria-[haspopup]:not-aria-disabled:opacity-80 motion-reduce:transition-[color,background-color,opacity] motion-reduce:[--press-scale:1] motion-reduce:active:not-aria-[haspopup]:not-aria-disabled:opacity-80 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-primary/80 aria-expanded:bg-primary/80",
        outline:
          "bg-foreground/[.04] text-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/[.07] aria-expanded:bg-foreground/[.07]",
        secondary:
          "bg-foreground/[.04] text-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/[.07] aria-expanded:bg-foreground/[.07]",
        ghost:
          "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/[.04] [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground aria-expanded:bg-foreground/[.07] aria-expanded:text-foreground",
        destructive:
          "bg-destructive/10 text-destructive-ink [@media(hover:hover)_and_(pointer:fine)]:hover:bg-destructive/15 aria-expanded:bg-destructive/15 focus-visible:outline-destructive dark:bg-destructive/20 dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-destructive/30",
        "ghost-destructive":
          "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-destructive/10 [@media(hover:hover)_and_(pointer:fine)]:hover:text-destructive-ink focus-visible:bg-destructive/10 focus-visible:text-destructive-ink focus-visible:outline-destructive aria-expanded:bg-destructive/10 aria-expanded:text-destructive-ink dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-destructive/20 dark:focus-visible:bg-destructive/20 dark:aria-expanded:bg-destructive/20",
        link: "text-primary underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:underline",
      },
      size: {
        default:
          "h-control gap-1.5 px-3 has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5",
        xs: "h-control-xs gap-1 rounded-control-xs px-2 text-small in-data-[slot=button-group]:rounded-control has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-control-sm gap-1 rounded-control-sm px-2.5 text-small in-data-[slot=button-group]:rounded-control has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-control-lg gap-2 px-4 has-data-[icon=inline-end]:pe-3 has-data-[icon=inline-start]:ps-3",
        icon: "size-control",
        "icon-xs":
          "size-control-xs rounded-control-xs in-data-[slot=button-group]:rounded-control [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm":
          "size-control-sm rounded-control-sm in-data-[slot=button-group]:rounded-control",
        "icon-lg": "size-control-lg",
      },
      shape: {
        default: "",
        round: "rounded-full in-data-[slot=button-group]:rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  shape = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, shape, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
