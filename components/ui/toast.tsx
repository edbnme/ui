"use client"

import * as React from "react"
import { useDirection } from "@base-ui/react/direction-provider"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"

import { usePortalContainer } from "@/lib/ui-environment"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { XIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const toast = ToastPrimitive.createToastManager()

function ToastProvider({ ...props }: ToastPrimitive.Provider.Props) {
  return <ToastPrimitive.Provider {...props} />
}

function ToastPortal({ container, ...props }: ToastPrimitive.Portal.Props) {
  const portalContainer = usePortalContainer(container)

  return (
    <ToastPrimitive.Portal
      data-slot="toast-portal"
      container={portalContainer}
      {...props}
    />
  )
}

// Above every overlay (they're z-50), so a toast raised from a dialog can be
// read, and pressing it doesn't land on the backdrop and close the dialog.
function ToastViewport({ className, ...props }: ToastPrimitive.Viewport.Props) {
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      className={cn(
        "pointer-events-none fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] z-100 mx-auto w-auto max-w-dialog outline-none sm:end-4 sm:start-auto sm:mx-0 sm:w-full",
        className
      )}
      {...props}
    />
  )
}

function Toast({ className, onKeyDown, ...props }: ToastPrimitive.Root.Props) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      onKeyDown={(event) => {
        onKeyDown?.(event)
        // Escape closes the focused toast, and only that: a dialog under it
        // listens on the document.
        if (event.key === "Escape") event.stopPropagation()
      }}
      className={cn(
        "group/toast pointer-events-auto absolute end-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom rounded-panel bg-popover text-popover-foreground shadow-popup outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring contrast-more:shadow-none contrast-more:outline contrast-more:outline-solid contrast-more:outline-foreground contrast-more:focus-visible:outline-2 forced-colors:outline forced-colors:outline-solid forced-colors:outline-[CanvasText] forced-colors:focus-visible:outline-2",
        "[--gap:0.75rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] [--toast-rest-transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height,0px))))_scale(var(--scale))] motion-reduce:[--toast-enter-transform:var(--toast-rest-transform)] motion-reduce:[--toast-exit-transform:var(--toast-rest-transform)]",
        "h-(--height) [transform:var(--toast-rest-transform)] [transition:transform_0.5s_var(--motion-ease-morph),opacity_0.5s,height_var(--motion-duration-disclosure)] data-swiping:duration-0 motion-reduce:transition-opacity motion-reduce:duration-100 motion-reduce:data-ending-style:duration-[80ms] motion-reduce:data-starting-style:opacity-0 motion-reduce:data-ending-style:opacity-0",
        "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
        "data-expanded:h-(--toast-height) data-expanded:[--toast-rest-transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
        "data-limited:opacity-0 data-starting-style:opacity-0 data-ending-style:opacity-0 data-starting-style:[transform:var(--toast-enter-transform,translateY(150%))]",
        "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:var(--toast-exit-transform,translateY(150%))]",
        "data-ending-style:data-[swipe-direction=down]:[transform:var(--toast-exit-transform,translateY(calc(var(--toast-swipe-movement-y)+150%)))]",
        "data-ending-style:data-[swipe-direction=left]:[transform:var(--toast-exit-transform,translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y)))]",
        "data-ending-style:data-[swipe-direction=right]:[transform:var(--toast-exit-transform,translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y)))]",
        "data-ending-style:data-[swipe-direction=up]:[transform:var(--toast-exit-transform,translateY(calc(var(--toast-swipe-movement-y)-150%)))]",
        "data-expanded:data-ending-style:data-[swipe-direction=down]:[transform:var(--toast-exit-transform,translateY(calc(var(--toast-swipe-movement-y)+150%)))]",
        "data-expanded:data-ending-style:data-[swipe-direction=left]:[transform:var(--toast-exit-transform,translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y)))]",
        "data-expanded:data-ending-style:data-[swipe-direction=right]:[transform:var(--toast-exit-transform,translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y)))]",
        "data-expanded:data-ending-style:data-[swipe-direction=up]:[transform:var(--toast-exit-transform,translateY(calc(var(--toast-swipe-movement-y)-150%)))]",
        className
      )}
      {...props}
    />
  )
}

function ToastContent({ className, ...props }: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn(
        "flex h-full items-center gap-3 overflow-hidden p-4 transition-opacity duration-250 ease-(--motion-ease-morph) motion-reduce:duration-100 data-behind:opacity-0 data-expanded:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn("text-body", className)}
      {...props}
    />
  )
}

function ToastDescription({
  className,
  ...props
}: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-small text-muted-foreground", className)}
      {...props}
    />
  )
}

function ToastAction({
  className,
  render = <Button variant="outline" />,
  ...props
}: ToastPrimitive.Action.Props) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      render={render}
      className={cn("shrink-0", className)}
      {...props}
    />
  )
}

function ToastClose({
  className,
  children,
  render = <Button variant="ghost" size="icon-sm" />,
  ...props
}: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close toast"
      render={render}
      className={cn(
        "relative shrink-0 text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground",
        className
      )}
      {...props}
    >
      {children ?? (
        <XIcon aria-hidden="true" />
      )}
    </ToastPrimitive.Close>
  )
}

// An icon that changes, as when a promise settles, fades in; the one a toast
// arrives with moves with the toast.
function ToastIcon({ type }: { type: string | undefined }) {
  const [shown, setShown] = React.useState({ type, changed: false })
  if (shown.type !== type) setShown({ type, changed: true })
  let icon: React.ReactNode = null

  if (type === "success") {
    icon = (
      <CircleCheckIcon aria-hidden="true" />
    )
  }

  if (type === "info") {
    icon = (
      <InfoIcon aria-hidden="true" />
    )
  }

  if (type === "warning") {
    icon = (
      <TriangleAlertIcon aria-hidden="true" />
    )
  }

  if (type === "error") {
    icon = (
      <OctagonXIcon className="text-destructive" aria-hidden="true" />
    )
  }

  if (type === "loading") {
    icon = (
      <Loader2Icon className="animate-[spin_700ms_linear_infinite] motion-reduce:animate-pulse" aria-hidden="true" />
    )
  }

  if (!icon) {
    return null
  }

  return (
    <span
      key={type}
      data-slot="toast-icon"
      className={cn(
        "shrink-0 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        shown.changed &&
          "transition-[opacity,scale] duration-(--motion-duration-disclosure) ease-(--motion-ease-out) starting:opacity-0 motion-safe:starting:scale-90"
      )}
    >
      {icon}
    </span>
  )
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()
  // Sideways is off the nearest edge, and the stack sits at the end one.
  const sideways = useDirection() === "rtl" ? "left" : "right"

  return toasts.map((toastItem) => (
    <Toast
      key={toastItem.id}
      toast={toastItem}
      swipeDirection={["down", sideways]}
    >
      <ToastContent>
        <ToastIcon type={toastItem.type} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <ToastTitle />
          <ToastDescription />
        </div>
        <ToastAction />
        <ToastClose />
      </ToastContent>
    </Toast>
  ))
}

function Toaster({
  children,
  toastManager = toast,
  ...props
}: ToastPrimitive.Provider.Props) {
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}
      <ToastPortal>
        <ToastViewport>
          <ToastList />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  )
}

const createToastManager = ToastPrimitive.createToastManager
const useToastManager = ToastPrimitive.useToastManager

export {
  Toaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
}
