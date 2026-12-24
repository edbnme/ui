"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

function Avatar({
  className,
  size = "default",
  ...props
}: AvatarPrimitive.Root.Props & {
  size?: "default" | "sm" | "lg"
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        // eslint-disable-next-line no-restricted-syntax -- scale-exception: avatars are 24, 32 and 40px, sized as content rather than controls
        "group/avatar relative grid size-8 shrink-0 grid-cols-1 grid-rows-1 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-foreground/10 data-[size=lg]:size-10 data-[size=sm]:size-6",
        // A fill under a photo that had to load, which fades out as it fades in.
        "before:rounded-full before:bg-muted before:opacity-0 before:transition-opacity before:duration-(--motion-duration-disclosure) before:ease-(--motion-ease-out) before:[grid-area:1/1] has-[[data-loading],[data-waited][data-starting-style]]:before:opacity-100 has-[[data-loading],[data-waited][data-starting-style]]:before:transition-none",
        className
      )}
      {...props}
    />
  )
}

// A photo that had to load fades in. It shares one grid cell with the fallback,
// inside any padding. One the browser
// already holds never reports "loading", so it is there from the first frame.
function AvatarImage({
  className,
  onLoadingStatusChange,
  ...props
}: AvatarPrimitive.Image.Props) {
  const [waited, setWaited] = React.useState(false)

  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      data-waited={waited || undefined}
      className={cn(
        "aspect-square size-full rounded-full object-cover [grid-area:1/1] data-error:opacity-0 data-loading:opacity-0",
        waited &&
          "transition-opacity duration-(--motion-duration-disclosure) ease-(--motion-ease-out) data-starting-style:opacity-0",
        className
      )}
      onLoadingStatusChange={(status) => {
        if (status === "loading") setWaited(true)
        onLoadingStatusChange?.(status)
      }}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted [grid-area:1/1] text-small text-muted-foreground group-data-[size=sm]/avatar:text-micro",
        className
      )}
      {...props}
    />
  )
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute end-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground bg-blend-color ring-2 ring-background select-none forced-colors:bg-[CanvasText] forced-colors:text-[Canvas]",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        // eslint-disable-next-line no-restricted-syntax -- scale-exception: the count matches the 24, 32 and 40px avatars
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-small text-muted-foreground ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
        className
      )}
      {...props}
    />
  )
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
}
