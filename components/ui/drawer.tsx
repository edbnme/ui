"use client"

import * as React from "react"
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer"

import { usePortalContainer } from "@/lib/ui-environment"
import { cn } from "@/lib/utils"

type DrawerContextProps = {
  hasSnapPoints: boolean
  modal: DrawerPrimitive.Root.Props["modal"]
  showSwipeHandle: boolean
  swipeDirection: NonNullable<DrawerPrimitive.Root.Props["swipeDirection"]>
}

const DrawerContext = React.createContext<DrawerContextProps | null>(null)

function useDrawer() {
  const context = React.useContext(DrawerContext)

  if (!context) {
    throw new Error("useDrawer must be used within a Drawer.")
  }

  return context
}

function Drawer({
  modal = true,
  showSwipeHandle = false,
  snapPoints,
  swipeDirection = "down",
  ...props
}: DrawerPrimitive.Root.Props & {
  showSwipeHandle?: boolean
}) {
  const hasSnapPoints = snapPoints != null && snapPoints.length > 0
  const contextValue = React.useMemo(
    () => ({ hasSnapPoints, modal, showSwipeHandle, swipeDirection }),
    [hasSnapPoints, modal, showSwipeHandle, swipeDirection]
  )

  return (
    <DrawerContext.Provider value={contextValue}>
      <DrawerPrimitive.Root
        data-slot="drawer"
        modal={modal}
        snapPoints={snapPoints}
        swipeDirection={swipeDirection}
        {...props}
      />
    </DrawerContext.Provider>
  )
}

function DrawerTrigger({ ...props }: DrawerPrimitive.Trigger.Props) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

function DrawerPortal({ container, ...props }: DrawerPrimitive.Portal.Props) {
  const portalContainer = usePortalContainer(container)

  return (
    <DrawerPrimitive.Portal
      data-slot="drawer-portal"
      container={portalContainer}
      {...props}
    />
  )
}

function DrawerClose({ ...props }: DrawerPrimitive.Close.Props) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

function DrawerOverlay({
  className,
  ...props
}: DrawerPrimitive.Backdrop.Props) {
  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/20 dark:bg-black/50 opacity-[max(var(--drawer-overlay-min-opacity,0),calc(1-var(--drawer-swipe-progress)))] transition-opacity duration-(--motion-duration-sheet) ease-(--motion-ease-drawer) motion-reduce:duration-(--motion-duration-surface-out) select-none data-ending-style:pointer-events-none data-ending-style:opacity-0 motion-safe:data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-snap-points:[--drawer-overlay-min-opacity:0.5] data-starting-style:opacity-0 data-swiping:duration-0 supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh",
        className
      )}
      {...props}
    />
  )
}

function DrawerSwipeHandle({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-swipe-handle"
      aria-hidden="true"
      className={cn(
        // A mouse can only drag from here, so the grab zone is wider than the
        // bar: 28px, reaching into the padding beside it.
        "before:absolute group-data-[swipe-axis=x]/drawer-popup:before:inset-y-0 group-data-[swipe-axis=x]/drawer-popup:before:w-control-sm group-data-[swipe-axis=y]/drawer-popup:before:inset-x-0 group-data-[swipe-axis=y]/drawer-popup:before:h-control-sm group-data-[swipe-direction=down]/drawer-popup:before:top-0 group-data-[swipe-direction=left]/drawer-popup:before:right-0 group-data-[swipe-direction=right]/drawer-popup:before:left-0 group-data-[swipe-direction=up]/drawer-popup:before:bottom-0",
        "relative z-10 flex shrink-0 cursor-grab transition-opacity duration-(--motion-duration-move) rtl:flex-row-reverse group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 group-data-[swipe-axis=x]/drawer-popup:h-full group-data-[swipe-axis=x]/drawer-popup:w-3 group-data-[swipe-axis=x]/drawer-popup:items-center group-data-[swipe-axis=y]/drawer-popup:h-3 group-data-[swipe-axis=y]/drawer-popup:w-full group-data-[swipe-axis=y]/drawer-popup:justify-center group-data-[swipe-direction=down]/drawer-popup:items-end group-data-[swipe-direction=left]/drawer-popup:order-last group-data-[swipe-direction=left]/drawer-popup:justify-start group-data-[swipe-direction=right]/drawer-popup:justify-end group-data-[swipe-direction=up]/drawer-popup:order-last group-data-[swipe-direction=up]/drawer-popup:items-start after:block after:shrink-0 after:rounded-full after:bg-foreground/15 group-data-[swipe-axis=x]/drawer-popup:after:h-24 group-data-[swipe-axis=x]/drawer-popup:after:w-1 group-data-[swipe-axis=y]/drawer-popup:after:h-1 group-data-[swipe-axis=y]/drawer-popup:after:w-24 active:cursor-grabbing",
        className
      )}
      {...props}
    />
  )
}

function DrawerContent({
  className,
  children,
  ...props
}: DrawerPrimitive.Popup.Props) {
  const { hasSnapPoints, modal, showSwipeHandle, swipeDirection } = useDrawer()
  const swipeAxis =
    swipeDirection === "down" || swipeDirection === "up" ? "y" : "x"

  return (
    <DrawerPortal data-slot="drawer-portal">
      {modal === true && (
        <DrawerOverlay data-snap-points={hasSnapPoints ? "" : undefined} />
      )}
      <DrawerPrimitive.Viewport
        data-slot="drawer-viewport"
        data-modal={modal}
        className="pointer-events-none fixed inset-0 z-50 select-none data-[modal=true]:pointer-events-auto"
      >
        <DrawerPrimitive.Popup
          data-slot="drawer-popup"
          data-swipe-axis={swipeAxis}
          data-snap-points={hasSnapPoints ? "" : undefined}
          className={cn(
            // Base.
            "group/drawer-popup pointer-events-auto fixed z-50 m-(--drawer-inset,0px) flex h-(--drawer-content-height) max-h-(--drawer-content-max-height,none) min-h-0 w-(--drawer-content-width,auto) flex-col bg-background text-body text-popover-foreground shadow-lift dark:bg-popover transition-[transform,height,opacity] duration-(--motion-duration-sheet) ease-(--motion-ease-drawer) outline-none select-none motion-reduce:transition-opacity motion-reduce:duration-(--motion-duration-surface-out) motion-reduce:data-starting-style:opacity-0 motion-reduce:data-ending-style:opacity-0 data-[swipe-direction=down]:rounded-t-card data-[swipe-direction=left]:rounded-r-card data-[swipe-direction=right]:rounded-l-card data-[swipe-direction=up]:rounded-b-card contrast-more:shadow-none contrast-more:outline contrast-more:outline-solid contrast-more:outline-foreground forced-colors:outline forced-colors:outline-solid forced-colors:outline-[CanvasText]",
            // Nested. The parent dims as it steps back.
            "data-nested-drawer-open:overflow-hidden before:pointer-events-none before:absolute before:inset-0 before:z-20 before:rounded-[inherit] before:bg-black/5 before:opacity-0 before:transition-opacity before:duration-(--motion-duration-sheet) before:ease-(--motion-ease-drawer) data-nested-drawer-open:before:opacity-100 motion-reduce:before:duration-(--motion-duration-surface-in) dark:before:bg-black/30",
            // Bleed.
            "after:pointer-events-none after:absolute after:bg-(--drawer-bleed-background,var(--background)) dark:after:bg-(--drawer-bleed-background,var(--popover)) data-[swipe-axis=x]:after:inset-y-0 data-[swipe-axis=x]:after:w-(--bleed) data-[swipe-axis=y]:after:inset-x-0 data-[swipe-axis=y]:after:h-(--bleed) data-[swipe-direction=down]:after:top-full data-[swipe-direction=left]:after:right-full data-[swipe-direction=right]:after:left-full data-[swipe-direction=up]:after:bottom-full",
            // Sizing. Viewport units only on iOS: Safari on a Mac drops the exit of
            // anything sized with them when the page's scrollbar comes back.
            "[--drawer-viewport-height:100%] supports-[-webkit-touch-callout:none]:[--drawer-viewport-height:100dvh] [--drawer-content-height:var(--drawer-height,auto)] data-[swipe-axis=x]:[--drawer-content-width:75%] data-[swipe-axis=y]:[--drawer-content-max-height:calc(var(--drawer-viewport-height)-6rem)] data-[swipe-axis=y]:data-snap-points:[--drawer-content-height:var(--drawer-viewport-height)] data-[swipe-axis=x]:sm:[--drawer-content-width:24rem]",
            // Snap points. A drawer resting partway is still full height, so it
            // pads the part that is off screen and its last rows stay in reach.
            // Behind a nested drawer it stands at its edge, like any parent.
            "[--snap-offset:var(--drawer-snap-point-offset,0px)] data-nested-drawer-open:[--snap-offset:0px] data-snap-points:touch-none motion-safe:data-snap-points:transition-[transform,height,padding,opacity] data-snap-points:data-[swipe-direction=down]:pb-[max(0px,calc(var(--snap-offset)+var(--drawer-swipe-movement-y,0px)))] data-snap-points:data-[swipe-direction=up]:pt-[max(0px,calc(-1*(var(--snap-offset)+var(--drawer-swipe-movement-y,0px))))]",
            // Stack.
            "[--bleed:3rem] [--peek:1rem] [--stack-height:var(--drawer-frontmost-height,var(--drawer-height,0px))] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-scale-base:max(0,calc(1-(var(--nested-drawers)*var(--stack-step))))] [--stack-scale:clamp(0,calc(var(--stack-scale-base)+(var(--stack-step)*var(--stack-progress))),1)] [--stack-shrink:calc(1-var(--stack-scale))] [--stack-step:0.05]",
            // Transitions. While swiped, Base UI turns them off itself, so a
            // release always animates.
            "motion-safe:data-ending-style:opacity-[0.9999] motion-safe:data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-nested-drawer-swiping:duration-0 motion-safe:data-ending-style:data-nested-drawer-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)]",
            // Axis: y.
            "data-[swipe-axis=y]:inset-x-0 data-[swipe-axis=y]:data-nested-drawer-open:h-(--stack-height)",
            // Axis: x.
            "data-[swipe-axis=x]:inset-y-0 data-[swipe-axis=x]:flex-row rtl:data-[swipe-axis=x]:flex-row-reverse",
            // Each direction writes the swipe straight into its transform. Held in
            // a custom property it would be inherited, and every frame of a drag
            // would restyle everything inside the drawer.
            // Direction: down.
            "data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:origin-bottom data-[swipe-direction=down]:[--closed-transform:translate3d(0,calc(100%+var(--drawer-inset,0px)+2px),0)] data-[swipe-direction=down]:transform-[translate3d(0,calc(var(--snap-offset)+var(--drawer-swipe-movement-y,0px)-var(--stack-peek-offset)-(var(--stack-shrink)*var(--stack-height))),0)_scale(var(--stack-scale))] motion-safe:data-[swipe-direction=down]:data-starting-style:transform-(--closed-transform) motion-safe:data-[swipe-direction=down]:data-ending-style:transform-(--closed-transform)",
            // Direction: up.
            "data-[swipe-direction=up]:[--drawer-safe-bottom:0px] data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:origin-top data-[swipe-direction=up]:[--closed-transform:translate3d(0,calc(-100%-var(--drawer-inset,0px)-2px),0)] data-[swipe-direction=up]:transform-[translate3d(0,calc(var(--snap-offset)+var(--drawer-swipe-movement-y,0px)+var(--stack-peek-offset)+(var(--stack-shrink)*var(--stack-height))),0)_scale(var(--stack-scale))] motion-safe:data-[swipe-direction=up]:data-starting-style:transform-(--closed-transform) motion-safe:data-[swipe-direction=up]:data-ending-style:transform-(--closed-transform)",
            // Direction: left.
            "data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:origin-left data-[swipe-direction=left]:[--closed-transform:translate3d(calc(-100%-var(--drawer-inset,0px)-2px),0,0)] data-[swipe-direction=left]:transform-[translate3d(calc(var(--drawer-swipe-movement-x,0px)+var(--stack-peek-offset)+(var(--stack-shrink)*100%)),0,0)_scale(var(--stack-scale))] motion-safe:data-[swipe-direction=left]:data-starting-style:transform-(--closed-transform) motion-safe:data-[swipe-direction=left]:data-ending-style:transform-(--closed-transform)",
            // Direction: right.
            "data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:origin-right data-[swipe-direction=right]:[--closed-transform:translate3d(calc(100%+var(--drawer-inset,0px)+2px),0,0)] data-[swipe-direction=right]:transform-[translate3d(calc(var(--drawer-swipe-movement-x,0px)-var(--stack-peek-offset)-(var(--stack-shrink)*100%)),0,0)_scale(var(--stack-scale))] motion-safe:data-[swipe-direction=right]:data-starting-style:transform-(--closed-transform) motion-safe:data-[swipe-direction=right]:data-ending-style:transform-(--closed-transform)",
            className
          )}
          {...props}
        >
          {showSwipeHandle && <DrawerSwipeHandle />}
          <DrawerPrimitive.Content
            data-slot="drawer-content"
            className={cn(
              "flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-contain rounded-[inherit] group-data-[swipe-axis=y]/drawer-popup:mx-auto group-data-[swipe-axis=y]/drawer-popup:w-full group-data-[swipe-axis=y]/drawer-popup:max-w-dialog transition-opacity duration-(--motion-duration-move) ease-(--motion-ease-out) select-text group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 group-data-swiping/drawer-popup:select-none"
            )}
          >
            {children}
          </DrawerPrimitive.Content>
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPortal>
  )
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        "flex shrink-0 flex-col gap-1.5 p-6 pb-5 group-data-[swipe-axis=y]/drawer-popup:text-center md:text-start",
        className
      )}
      {...props}
    />
  )
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn(
        "mt-auto flex shrink-0 flex-col gap-2 p-6 pt-0 pb-[calc(1.5rem+var(--drawer-safe-bottom,env(safe-area-inset-bottom,0px)))]",
        className
      )}
      {...props}
    />
  )
}

function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn(
        "font-heading text-body text-foreground",
        className
      )}
      {...props}
    />
  )
}

function DrawerDescription({
  className,
  ...props
}: DrawerPrimitive.Description.Props) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("text-small text-balance text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerSwipeHandle,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
}
