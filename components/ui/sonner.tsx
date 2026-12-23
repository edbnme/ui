"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

// Sonner draws focus as a faint box-shadow, which our own shadow replaces.
const focusRing =
  "focus-visible:outline-2! focus-visible:outline-solid! focus-visible:outline-offset-2! focus-visible:outline-ring!"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      // Sonner turns every transition off under reduced motion. These bring the
      // fade back, and hold a leaving toast in place until it has faded.
      className="toaster group motion-reduce:[&_[data-sonner-toast]]:transition-opacity! motion-reduce:[&_[data-sonner-toast]]:duration-100! motion-reduce:[&_[data-sonner-toast][data-removed=true]]:[transition:opacity_100ms,transform_0s_100ms]! motion-reduce:[&_[data-sonner-toast][data-swipe-out=true]]:opacity-0!"
      icons={{
        success: (
          <CircleCheckIcon className="size-4" />
        ),
        info: (
          <InfoIcon className="size-4" />
        ),
        warning: (
          <TriangleAlertIcon className="size-4" />
        ),
        error: (
          <OctagonXIcon className="size-4" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-[spin_700ms_linear_infinite] motion-reduce:animate-pulse" />
        ),
      }}
      style={
        {
          fontFamily: "var(--font-sans)",
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "transparent",
          // The 14px panel radius, like the other floating surfaces.
          "--border-radius": "14px",
          // The dialog width, like the other toasts.
          "--width": "var(--container-dialog)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          // Our floating-paper shadow and one text weight over Sonner's own.
          toast: `cn-toast font-sans text-body! shadow-popup! contrast-more:border-foreground! ${focusRing}`,
          title: "text-body! [font-weight:inherit]!",
          description: "text-small! [font-weight:inherit]!",
          // Actions are default buttons: 32px, 15px text, the 10px curve.
          actionButton: `h-control! rounded-control! px-3! text-body! [font-weight:inherit]! ${focusRing}`,
          cancelButton: `h-control! rounded-control! px-3! text-body! [font-weight:inherit]! ${focusRing}`,
          // 20px to look at, 44px to touch.
          closeButton: `pointer-coarse:after:absolute pointer-coarse:after:-inset-3.25 pointer-coarse:after:content-[''] ${focusRing}`,
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
