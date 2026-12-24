import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

// A browser tints a field it filled in and forbids changing that background,
// so an inset shadow covers it with the muted tone.
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-control w-full min-w-0 rounded-control border border-input bg-transparent px-3 py-1 text-body outline-none pointer-coarse:min-h-control-touch pointer-coarse:text-base transition-[color,background-color] duration-(--motion-duration-press) ease-(--motion-ease-out) file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-body file:text-foreground placeholder:text-muted-foreground focus-visible:outline-1 focus-visible:outline-solid focus-visible:-outline-offset-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/40 autofill:shadow-[inset_0_0_0_999px_var(--muted)] autofill:caret-foreground not-forced-colors:autofill:[-webkit-text-fill-color:var(--foreground)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
