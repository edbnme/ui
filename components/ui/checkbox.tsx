"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"

import { cn } from "@/lib/utils"
import { CheckIcon, MinusIcon } from "lucide-react"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-control-edge bg-transparent outline-none transition-[background-color,border-color] duration-(--motion-duration-hover) ease-(--motion-ease-out) after:absolute after:-inset-1.25 pointer-coarse:after:-inset-3.25 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground dark:data-indeterminate:bg-primary",
        className
      )}
      {...props}
    >
      {/* The mark fades with the box, and keeps its colour and shape on the
          way out: a dash would otherwise turn into a dark tick as it leaves. */}
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="group/checkbox-indicator grid place-content-center text-current transition-opacity duration-(--motion-duration-hover) ease-(--motion-ease-out) data-starting-style:opacity-0 data-ending-style:text-primary-foreground data-ending-style:opacity-0 [&>svg]:col-start-1 [&>svg]:row-start-1 [&>svg]:size-3 data-ending-style:[&>svg]:transition-[visibility] data-ending-style:[&>svg]:delay-(--motion-duration-hover)"
      >
        {/* Partly selected shows a dash, not a tick. */}
        <CheckIcon className="group-data-indeterminate/checkbox-indicator:invisible" />
        <MinusIcon className="invisible group-data-indeterminate/checkbox-indicator:visible" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
