"use client"

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

// A list given overflow-x-auto scrolls sideways without drawing scrollbars
// inside the 32px pill; arrow keys and swipes still reach every tab.
const tabsListVariants = cva(
  "group/tabs-list relative isolate inline-flex w-fit items-center justify-center rounded-control p-[3px] text-muted-foreground group-data-horizontal/tabs:h-control pointer-coarse:min-h-control-touch group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
  {
    variants: {
      variant: {
        default: "bg-foreground/[.04]",
        line: "gap-1 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TabsList({
  className,
  variant = "default",
  children,
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    >
      {/* One indicator slides to the active tab: the pill behind it, or the
          line variant's underline, drawn as its ::after under the label and
          not the padding around it. It moves by
          transform, so the tabs never reflow, and it's placed before
          hydration, so it never slides in from the start on load. */}
      <TabsPrimitive.Indicator
        data-slot="tabs-indicator"
        renderBeforeHydration
        className={cn(
          "absolute top-0 left-0 -z-1 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) translate-y-(--active-tab-top) transition-[translate,width,height] duration-(--motion-duration-disclosure) ease-(--motion-ease-out) motion-reduce:transition-none",
          variant === "line"
            ? "after:absolute after:bg-foreground group-data-horizontal/tabs:after:inset-x-3.25 group-data-horizontal/tabs:after:-bottom-1 group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-px group-data-vertical/tabs:after:-end-0.75 group-data-vertical/tabs:after:w-0.5 forced-colors:after:bg-[CanvasText]"
            : "rounded-[calc(var(--radius-control)-3px)] bg-popover shadow-[0_1px_2px_rgb(16_16_20/0.08)] dark:bg-foreground/10 dark:shadow-none"
        )}
      />
      {children}
    </TabsPrimitive.List>
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-[calc(var(--radius-control)-3px)] border border-transparent px-3 py-0 text-body leading-5 whitespace-nowrap text-muted-foreground transition-none group-data-vertical/tabs:h-auto group-data-vertical/tabs:min-h-control-sm pointer-coarse:group-data-vertical/tabs:min-h-control-touch group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pe-1 has-data-[icon=inline-start]:ps-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 group-data-[variant=default]/tabs-list:data-active:shadow-none group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
        "data-active:text-foreground",
        // Forced colors drop the pill's fill, so there the tab itself carries
        // the highlight, with its label's colour, and the two can't part.
        "forced-colors:group-data-[variant=default]/tabs-list:data-active:forced-color-adjust-none forced-colors:group-data-[variant=default]/tabs-list:data-active:bg-[Highlight]! forced-colors:group-data-[variant=default]/tabs-list:data-active:text-[HighlightText]! forced-colors:group-data-[variant=default]/tabs-list:data-active:**:text-[HighlightText]! forced-colors:group-data-[variant=default]/tabs-list:data-active:outline-[CanvasText]!",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("flex-1 text-body outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
