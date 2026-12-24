"use client"

import * as React from "react"
import { useRender } from "@base-ui/react/use-render"
import {
  MessageScroller as MessageScrollerPrimitive,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from "@shadcn/react/message-scroller"

import { useUIEnvironmentActive, useUIWindow } from "@/lib/ui-environment"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ArrowDownIcon } from "lucide-react"

function MessageScrollerProvider(
  props: React.ComponentProps<typeof MessageScrollerPrimitive.Provider>
) {
  return <MessageScrollerPrimitive.Provider {...props} />
}

function MessageScroller({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Root>) {
  return (
    <MessageScrollerPrimitive.Root
      data-slot="message-scroller"
      className={cn(
        "group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

// A server-rendered chat arrives scrolled to its top, so it stays hidden until
// the first scroll has put it in place.
function MessageScrollerViewport({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Viewport>) {
  return (
    <MessageScrollerPrimitive.Viewport
      data-slot="message-scroller-viewport"
      className={cn(
        "size-full min-h-0 min-w-0 outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-ring scroll-fade-b [scrollbar-width:thin] [scrollbar-gutter:stable] overflow-y-auto overscroll-contain contain-content data-pending-scroll:invisible data-autoscrolling:[scrollbar-color:transparent_transparent]",
        className
      )}
      {...props}
    />
  )
}

function MessageScrollerContent({
  className,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Content>) {
  return (
    <MessageScrollerPrimitive.Content
      data-slot="message-scroller-content"
      className={cn("flex h-max min-h-full flex-col gap-6 px-1 py-2", className)}
      {...props}
    />
  )
}

// Items off screen skip rendering, which also clips whatever hangs outside
// them. Focus rings get 4px of room; an item with reactions on its bubble is
// always rendered, so the reactions show whole.
function MessageScrollerItem({
  className,
  scrollAnchor = false,
  ...props
}: React.ComponentProps<typeof MessageScrollerPrimitive.Item>) {
  return (
    <MessageScrollerPrimitive.Item
      data-slot="message-scroller-item"
      scrollAnchor={scrollAnchor}
      className={cn(
        "min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto] [overflow-clip-margin:4px] has-data-[slot=bubble-reactions]:[content-visibility:visible]",
        className
      )}
      {...props}
    />
  )
}

const messageScrollerButtonClassName =
  "absolute inset-s-1/2 -translate-x-1/2 border-transparent bg-popover text-foreground shadow-popup transition-[color,background-color,opacity,scale] duration-(--motion-duration-surface-in) ease-(--motion-ease-out) [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[color-mix(in_oklab,var(--popover),var(--foreground)_4%)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground data-[active=false]:pointer-events-none data-[active=false]:opacity-0 data-[active=false]:duration-(--motion-duration-surface-out) data-[direction=end]:bottom-4 data-[direction=start]:top-4 rtl:translate-x-1/2 data-[direction=start]:[&_svg]:rotate-180"

type MessageScrollerButtonProps = React.ComponentProps<
  typeof MessageScrollerPrimitive.Button
> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">

function getViewport(button: HTMLElement | null) {
  return (
    button
      ?.closest<HTMLElement>("[data-slot='message-scroller']")
      ?.querySelector<HTMLElement>("[data-slot='message-scroller-viewport']") ??
    null
  )
}

function MessageScrollerButton(props: MessageScrollerButtonProps) {
  const environmentActive = useUIEnvironmentActive()
  const ownerWindow = useUIWindow()
  const resolvedBehavior = ownerWindow?.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "instant" : props.behavior

  if (environmentActive) return <EnvironmentMessageScrollerButton {...props} behavior={resolvedBehavior} />

  return <DefaultMessageScrollerButton {...props} behavior={resolvedBehavior} />
}

function DefaultMessageScrollerButton({
  direction = "end",
  className,
  children,
  onClick,
  render,
  variant = "secondary",
  size = "icon-sm",
  ...props
}: MessageScrollerButtonProps) {
  return (
    <MessageScrollerPrimitive.Button
      data-slot="message-scroller-button"
      data-direction={direction}
      data-variant={variant}
      data-size={size}
      direction={direction}
      className={cn(
        messageScrollerButtonClassName,
        className
      )}
      render={render ?? <Button variant={variant} size={size} />}
      onClick={(event) => {
        onClick?.(event)
        // The button goes inert once it has done its job, so hand the
        // keyboard's place to the list instead of dropping it.
        if (!event.defaultPrevented)
          getViewport(event.currentTarget)?.focus({ preventScroll: true })
      }}
      {...props}
    >
      {children ?? (
        <>
          <ArrowDownIcon
          />
          <span className="sr-only">
            {direction === "end" ? "Scroll to end" : "Scroll to start"}
          </span>
        </>
      )}
    </MessageScrollerPrimitive.Button>
  )
}

function EnvironmentMessageScrollerButton({
  behavior = "smooth",
  children,
  className,
  direction = "end",
  onClick,
  ref,
  render,
  size = "icon-sm",
  tabIndex,
  type = "button",
  variant = "secondary",
  ...props
}: MessageScrollerButtonProps) {
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const [active, setActive] = React.useState(false)

  React.useLayoutEffect(() => {
    const viewport = getViewport(buttonRef.current)
    if (!viewport) return

    const sync = () => {
      const remaining =
        viewport.scrollHeight - viewport.clientHeight - viewport.scrollTop
      setActive(direction === "end" ? remaining > 8 : viewport.scrollTop > 8)
    }
    const ownerWindow = viewport.ownerDocument.defaultView
    const ResizeObserverConstructor = ownerWindow?.ResizeObserver
    const resizeObserver = ResizeObserverConstructor
      ? new ResizeObserverConstructor(sync)
      : null

    sync()
    viewport.addEventListener("scroll", sync, { passive: true })
    resizeObserver?.observe(viewport)
    // The content grows under a still viewport while a reply streams in.
    const content = viewport.querySelector(
      "[data-slot='message-scroller-content']"
    )
    if (content) resizeObserver?.observe(content)

    return () => {
      viewport.removeEventListener("scroll", sync)
      resizeObserver?.disconnect()
    }
  }, [direction])

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!active) return
    onClick?.(event)
    if (event.defaultPrevented) return

    const viewport = getViewport(buttonRef.current)
    if (!viewport) return
    viewport.focus({ preventScroll: true })
    viewport.scrollTo({
      behavior,
      top: direction === "end" ? viewport.scrollHeight : 0,
    })
  }

  return useRender({
    defaultTagName: "button",
    render: (render ?? (
      <Button variant={variant} size={size} />
    )) as useRender.RenderProp<{ active: boolean; direction: typeof direction }>,
    ref: ref ? [buttonRef, ref] : buttonRef,
    state: { active, direction },
    stateAttributesMapping: {
      active: (value) => ({ "data-active": value ? "true" : "false" }),
      direction: (value) => ({ "data-direction": value }),
    },
    props: {
      ...props,
      "data-size": size,
      "data-slot": "message-scroller-button",
      "data-variant": variant,
      children: children ?? (
        <>
          <ArrowDownIcon />
          <span className="sr-only">
            {direction === "end" ? "Scroll to end" : "Scroll to start"}
          </span>
        </>
      ),
      className: cn(
        messageScrollerButtonClassName,
        className
      ),
      inert: active ? undefined : true,
      onClick: handleClick,
      tabIndex: active ? tabIndex : -1,
      type,
    },
  })
}

export {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
}
