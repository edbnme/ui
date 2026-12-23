"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

import { usePortalContainer } from "@/lib/ui-environment"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"

function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal({ container, ...props }: DialogPrimitive.Portal.Props) {
  const portalContainer = usePortalContainer(container)

  return (
    <DialogPrimitive.Portal
      data-slot="dialog-portal"
      container={portalContainer}
      {...props}
    />
  )
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-black/20 transition-opacity duration-(--motion-duration-disclosure) ease-(--motion-ease-out) data-starting-style:opacity-0 data-ending-style:opacity-0 supports-[-webkit-touch-callout:none]:absolute supports-[-webkit-touch-callout:none]:min-h-dvh dark:bg-black/50",
        className
      )}
      {...props}
    />
  )
}

// One sheet of paper, as on kew.edbn.me, with Base UI's motion: it rises a
// touch and settles in 100ms, and steps back and dims while a dialog opened
// from it sits on top. With a DialogBody inside, the dialog and any form
// around the body become columns, so the body is the part that gives way.
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(
          "fixed top-[calc(50%+1.25rem*var(--nested-dialogs))] left-1/2 z-50 grid w-dialog max-w-[calc(100%-2rem)] [--dialog-height:100%] supports-[-webkit-touch-callout:none]:[--dialog-height:100dvh] max-h-[calc(var(--dialog-height)-2rem)] -translate-x-1/2 -translate-y-1/2 scale-[calc(1-0.1*var(--nested-dialogs))] motion-reduce:[--nested-dialogs:0]! gap-5 overflow-y-auto overscroll-contain rounded-card bg-background p-6 text-body text-popover-foreground shadow-lift outline-none dark:bg-popover transition-[top,scale,opacity] duration-(--motion-duration-surface-in) ease-(--motion-ease-out) after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-black/5 after:opacity-0 after:transition-opacity after:duration-(--motion-duration-surface-in) after:ease-(--motion-ease-out) motion-safe:data-starting-style:top-[calc(50%+0.25rem+1.25rem*var(--nested-dialogs))] motion-safe:data-starting-style:scale-[.96] data-starting-style:opacity-0 motion-safe:data-ending-style:top-[calc(50%+0.25rem+1.25rem*var(--nested-dialogs))] motion-safe:data-ending-style:scale-[.96] data-ending-style:opacity-0 data-nested-dialog-open:after:opacity-100 dark:after:bg-black/30 motion-reduce:transition-opacity contrast-more:shadow-none contrast-more:outline contrast-more:outline-solid contrast-more:outline-foreground forced-colors:outline forced-colors:outline-solid forced-colors:outline-[CanvasText] has-data-[slot=dialog-body]:flex has-data-[slot=dialog-body]:flex-col has-data-[slot=dialog-body]:overflow-x-hidden **:has-data-[slot=dialog-body]:flex **:has-data-[slot=dialog-body]:flex-col [@media(height>20rem)]:**:has-data-[slot=dialog-body]:min-h-0",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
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
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-1.5 pe-8", className)}
      {...props}
    />
  )
}

// The part that scrolls when the dialog is taller than the screen, so the
// header, the footer and the close button stay in view. Optional: without it
// the whole dialog scrolls, as it also does on a screen too short to share.
// It reaches the dialog's sides and a little past its own top and bottom, so
// focus rings at its edges aren't cut off. Give a body with nothing to focus
// `tabIndex={0}`, so the keyboard can scroll it.
function DialogBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-body"
      className={cn(
        "-mx-6 -my-1.5 flex-auto scroll-py-1.5 overflow-y-auto overscroll-contain px-6 py-1.5 outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-ring [@media(height<=20rem)]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="outline" />}>
          Close
        </DialogPrimitive.Close>
      )}
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "font-heading text-body",
        className
      )}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-small text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:[@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
