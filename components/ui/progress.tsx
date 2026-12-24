"use client"

import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

function Progress({
  className,
  children,
  value,
  ...props
}: ProgressPrimitive.Root.Props) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      className={cn("flex w-full flex-wrap gap-x-3 gap-y-2", className)}
      {...props}
    >
      {children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  )
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      className={cn(
        "relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-foreground/10 forced-colors:outline forced-colors:outline-[CanvasText]",
        className
      )}
      data-slot="progress-track"
      {...props}
    />
  )
}

// With no value yet, a short fill crosses the track from the reading side;
// under reduced motion a full one fades in and out where it is. Its width is a
// minimum over 0, so the first value grows from the start.
function ProgressIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "h-full bg-primary transition-[width] duration-500 ease-(--motion-ease-out) motion-reduce:transition-none forced-colors:bg-[CanvasText]",
        "motion-safe:data-indeterminate:w-0 motion-safe:data-indeterminate:min-w-2/5 motion-safe:data-indeterminate:animate-progress-indeterminate motion-safe:rtl:data-indeterminate:ms-auto motion-safe:rtl:data-indeterminate:[animation-direction:reverse]",
        "motion-reduce:data-indeterminate:w-full motion-reduce:data-indeterminate:animate-pulse",
        className
      )}
      {...props}
    />
  )
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      className={cn("text-body", className)}
      data-slot="progress-label"
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      className={cn(
        "ms-auto text-small text-muted-foreground tabular-nums",
        className
      )}
      data-slot="progress-value"
      {...props}
    />
  )
}

export {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressLabel,
  ProgressValue,
}
