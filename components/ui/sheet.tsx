"use client"

import * as React from "react"
import { Drawer as SheetPrimitive } from "@base-ui/react/drawer"

import { usePortalContainer } from "@/lib/ui-environment"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"

type SheetSide = "top" | "right" | "bottom" | "left"

const swipeDirections = {
  top: "up",
  right: "right",
  bottom: "down",
  left: "left",
} as const

// A sheet is Base UI's drawer: it slides in from its edge and can be swiped
// back out. The side is set on SheetContent, as in shadcn, while Base UI
// takes the swipe direction on the root, so the content passes it up.
const SheetSideContext = React.createContext<React.Dispatch<
  React.SetStateAction<SheetSide>
> | null>(null)

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  const [side, setSide] = React.useState<SheetSide>("right")

  return (
    <SheetSideContext.Provider value={setSide}>
      <SheetPrimitive.Root
        data-slot="sheet"
        swipeDirection={swipeDirections[side]}
        {...props}
      />
    </SheetSideContext.Provider>
  )
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({ container, ...props }: SheetPrimitive.Portal.Props) {
  const portalContainer = usePortalContainer(container)

  return (
    <SheetPrimitive.Portal
      data-slot="sheet-portal"
      container={portalContainer}
      {...props}
    />
  )
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/20 opacity-[calc(1-var(--drawer-swipe-progress,0))] transition-opacity duration-(--motion-duration-sheet) ease-(--motion-ease-drawer) select-none data-swiping:duration-0 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*400ms)] motion-reduce:duration-(--motion-duration-surface-out) supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh dark:bg-black/50",
        className
      )}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  keepMounted = false,
  ...props
}: SheetPrimitive.Popup.Props & {
  side?: SheetSide
  showCloseButton?: boolean
  keepMounted?: boolean
}) {
  const setSide = React.useContext(SheetSideContext)

  useIsomorphicLayoutEffect(() => {
    setSide?.(side)
  }, [setSide, side])

  return (
    <SheetPortal keepMounted={keepMounted}>
      <SheetOverlay />
      <SheetPrimitive.Viewport
        data-slot="sheet-viewport"
        className="pointer-events-none fixed inset-0 z-50"
      >
        <SheetPrimitive.Popup
          data-slot="sheet-content"
          data-side={side}
          className={cn(
            // Base: Base UI's drawer timing. While swiped, Base UI turns the
            // transition off itself, so a release always animates.
            "pointer-events-auto fixed z-50 flex max-h-(--sheet-max-height) flex-col gap-4 overflow-y-auto overscroll-contain bg-background text-body text-popover-foreground dark:bg-popover outline-none transition-[transform,box-shadow,filter] duration-[var(--motion-duration-sheet),0s,0s] delay-[0s,var(--motion-duration-sheet),var(--motion-duration-sheet)] ease-(--motion-ease-drawer) data-swiping:select-none motion-safe:data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*400ms)] motion-reduce:transition-opacity motion-reduce:duration-(--motion-duration-surface-out) motion-reduce:data-starting-style:opacity-0 motion-reduce:data-ending-style:opacity-0 contrast-more:outline contrast-more:outline-solid contrast-more:outline-foreground forced-colors:outline forced-colors:outline-solid forced-colors:outline-[CanvasText]",
            // Viewport units only on iOS: Safari on a Mac drops the exit of
            // anything sized with them when the page's scrollbar comes back.
            "[--sheet-max-height:100%] supports-[-webkit-touch-callout:none]:[--sheet-max-height:100dvh]",
            // Bleed: while it's swiped, paper past the anchored edge, so pulling
            // the sheet inward shows no gap. The delay above keeps it until the
            // sheet is back. It is a shadow because the sheet clips its content,
            // and a filter in forced colors, where shadows are dropped. A sheet
            // with its own background sets --sheet-bleed-background to match.
            "[--sheet-bleed:var(--sheet-bleed-x,0px)_var(--sheet-bleed-y,0px)_0_0_var(--sheet-bleed-background,var(--background))] dark:[--sheet-bleed:var(--sheet-bleed-x,0px)_var(--sheet-bleed-y,0px)_0_0_var(--sheet-bleed-background,var(--popover))] shadow-[shadow:var(--sheet-bleed),var(--elevation-lift)] contrast-more:shadow-[shadow:var(--sheet-bleed)] forced-colors:[filter:drop-shadow(var(--sheet-bleed-x,0px)_var(--sheet-bleed-y,0px)_0_Canvas)]",
            // Right and left: full height, 3/4 of a phone, 24rem from sm, rounded
            // on the edge that faces in (as the drawer is).
            "data-[side=left]:data-swiping:[--sheet-bleed-x:-3rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:sm:max-w-dialog data-[side=left]:rounded-r-card data-[side=left]:transform-[translateX(var(--drawer-swipe-movement-x,0px))] motion-safe:data-[side=left]:data-starting-style:transform-[translateX(calc(-100%-2px))] motion-safe:data-[side=left]:data-ending-style:transform-[translateX(calc(-100%-2px))]",
            "data-[side=right]:data-swiping:[--sheet-bleed-x:3rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:sm:max-w-dialog data-[side=right]:rounded-l-card data-[side=right]:transform-[translateX(var(--drawer-swipe-movement-x,0px))] motion-safe:data-[side=right]:data-starting-style:transform-[translateX(calc(100%+2px))] motion-safe:data-[side=right]:data-ending-style:transform-[translateX(calc(100%+2px))]",
            // Top and bottom: full width, rounded on the edge that faces in.
            "data-[side=top]:data-swiping:[--sheet-bleed-y:-3rem] data-[side=top]:[--sheet-safe-bottom:0px] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:rounded-b-card data-[side=top]:transform-[translateY(var(--drawer-swipe-movement-y,0px))] motion-safe:data-[side=top]:data-starting-style:transform-[translateY(calc(-100%-2px))] motion-safe:data-[side=top]:data-ending-style:transform-[translateY(calc(-100%-2px))]",
            "data-[side=bottom]:data-swiping:[--sheet-bleed-y:3rem] data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:rounded-t-card data-[side=bottom]:transform-[translateY(var(--drawer-swipe-movement-y,0px))] motion-safe:data-[side=bottom]:data-starting-style:transform-[translateY(calc(100%+2px))] motion-safe:data-[side=bottom]:data-ending-style:transform-[translateY(calc(100%+2px))]",
            className
          )}
          {...props}
        >
          <SheetPrimitive.Content
            data-slot="sheet-inner"
            // Whatever wraps a SheetBody, such as a form, stacks its parts as
            // the sheet does. `:where` lets the wrapper's own classes win.
            className="contents gap-[inherit] [:where(&_*:has([data-slot=sheet-body]))]:flex [:where(&_*:has([data-slot=sheet-body]))]:flex-auto [:where(&_*:has([data-slot=sheet-body]))]:flex-col [:where(&_*:has([data-slot=sheet-body]))]:gap-[inherit] [@media(height>20rem)]:[:where(&_*:has([data-slot=sheet-body]))]:min-h-0"
          >
            {children}
          </SheetPrimitive.Content>
          {showCloseButton && (
            <SheetPrimitive.Close
              data-slot="sheet-close"
              render={
                <Button
                  variant="ghost"
                  className="absolute top-3 end-3 text-muted-foreground"
                  size="icon-sm"
                />
              }
            >
              <XIcon />
              <span className="sr-only">Close</span>
            </SheetPrimitive.Close>
          )}
        </SheetPrimitive.Popup>
      </SheetPrimitive.Viewport>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-1.5 p-6 pe-12", className)}
      {...props}
    />
  )
}

// The part that scrolls when the sheet is taller than the screen, so the
// header, the footer and the close button stay in view. Optional: without it
// the whole sheet scrolls, as it also does on a screen too short to share. It
// reaches a little past its own top and bottom, so focus rings at its edges
// aren't cut off. Give a body with nothing to focus `tabIndex={0}`, so the
// keyboard can scroll it.
function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-body"
      className={cn(
        "-my-1.5 flex-auto scroll-py-1.5 overflow-y-auto overscroll-contain px-6 py-1.5 last:mb-0 last:pb-[calc(1.5rem+var(--sheet-safe-bottom,env(safe-area-inset-bottom,0px)))] outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-ring [@media(height<=20rem)]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn(
        "mt-auto flex flex-col gap-2 p-6 pb-[calc(1.5rem+var(--sheet-safe-bottom,env(safe-area-inset-bottom,0px)))]",
        className
      )}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "font-heading text-body text-foreground",
        className
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-small text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetBody,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
