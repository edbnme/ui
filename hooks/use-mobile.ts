import * as React from "react"

import { useUIWindow } from "@/lib/ui-environment"

// Tailwind's `md`, in the same unit, so this switches exactly where `md:` does
// at any browser font size.
const MOBILE_QUERY = "(width < 48rem)"

/**
 * Below the `md` breakpoint. Read from the media query as the component
 * renders, so a client render never starts as desktop and flips after
 * mounting. On the server, and while hydrating server HTML, it's false.
 */
export function useIsMobile() {
  const ownerWindow = useUIWindow()

  const subscribe = React.useCallback(
    (onChange: () => void) => {
      const mql = ownerWindow?.matchMedia?.(MOBILE_QUERY)
      if (!mql) return () => {}
      mql.addEventListener("change", onChange)
      return () => mql.removeEventListener("change", onChange)
    },
    [ownerWindow]
  )

  return React.useSyncExternalStore(
    subscribe,
    () => ownerWindow?.matchMedia?.(MOBILE_QUERY).matches ?? false,
    () => false
  )
}
