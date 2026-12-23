"use client"

import * as ResizablePrimitive from "react-resizable-panels"

import { cn } from "@/lib/utils"

// 40px around the divider for a finger, the library's own 10px for a mouse.
const HIT_AREA = { coarse: 40, fine: 10 }

function ResizablePanelGroup({
  className,
  resizeTargetMinimumSize = HIT_AREA,
  ...props
}: ResizablePrimitive.GroupProps) {
  return (
    <ResizablePrimitive.Group
      data-slot="resizable-panel-group"
      resizeTargetMinimumSize={resizeTargetMinimumSize}
      className={cn("flex h-full w-full", className)}
      {...props}
    />
  )
}

function ResizablePanel({ ...props }: ResizablePrimitive.PanelProps) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />
}

function ResizableHandle({
  withHandle,
  className,
  ...props
}: ResizablePrimitive.SeparatorProps & {
  withHandle?: boolean
}) {
  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      aria-label="Resize panels"
      className={cn(
        "relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 after:transition-[background-color] after:duration-(--motion-duration-hover) data-[separator=hover]:after:bg-foreground/20 data-[separator=active]:after:bg-ring focus-visible:outline-none focus-visible:after:bg-ring forced-colors:bg-[CanvasText] forced-colors:data-[separator=hover]:after:bg-[CanvasText] forced-colors:data-[separator=active]:after:bg-[Highlight] forced-colors:focus-visible:after:bg-[Highlight] aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-1 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="z-10 flex h-6 w-1 shrink-0 rounded-control bg-control-edge transition-[background-color] duration-(--motion-duration-hover) [:focus-visible>&]:bg-ring [[data-separator=active]>&]:bg-ring forced-colors:bg-[CanvasText]!" />
      )}
    </ResizablePrimitive.Separator>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }
