"use client"

import * as React from "react"
import { useDirection } from "@base-ui/react/direction-provider"
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react"

import { useUIWindow } from "@/lib/ui-environment"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

type CarouselProps = {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
}

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: ReturnType<typeof useEmblaCarousel>[1]
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
} & CarouselProps

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }

  return context
}

function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  onKeyDown,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const ownerWindow = useUIWindow()
  const providedDirection = useDirection()
  const direction = opts?.direction ?? providedDirection
  const [reducedMotion, setReducedMotion] = React.useState(false)
  React.useEffect(() => {
    const preference = ownerWindow?.matchMedia("(prefers-reduced-motion: reduce)")
    if (!preference) return
    const update = () => setReducedMotion(preference.matches)
    update()
    preference.addEventListener("change", update)
    return () => preference.removeEventListener("change", update)
  }, [ownerWindow])
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      direction,
      ...(reducedMotion ? { duration: 0 } : {}),
      axis: orientation === "horizontal" ? "x" : "y",
    },
    plugins
  )
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return
    setCanScrollPrev(api.canScrollPrev())
    setCanScrollNext(api.canScrollNext())
  }, [])

  const scrollPrev = React.useCallback((event?: React.MouseEvent) => {
    api?.scrollPrev(!event || event.detail === 0 || reducedMotion)
  }, [api, reducedMotion])

  const scrollNext = React.useCallback((event?: React.MouseEvent) => {
    api?.scrollNext(!event || event.detail === 0 || reducedMotion)
  }, [api, reducedMotion])

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event)
      const target = event.target as HTMLElement
      // A widget inside a slide keeps its arrows: it has handled the key by
      // now, or it is one that moves without handling it. A menu opened from
      // a slide reaches here too, from its portal.
      if (
        event.defaultPrevented ||
        !event.currentTarget.contains(target) ||
        target.closest(
          "input, textarea, select, audio, video, [contenteditable='true'], [role='toolbar']"
        )
      )
        return
      const [previous, next] =
        orientation === "vertical"
          ? ["ArrowUp", "ArrowDown"]
          : direction === "rtl"
            ? ["ArrowRight", "ArrowLeft"]
            : ["ArrowLeft", "ArrowRight"]
      if (event.key === previous) {
        event.preventDefault()
        api?.scrollPrev(true)
      } else if (event.key === next) {
        event.preventDefault()
        api?.scrollNext(true)
      }
    },
    [api, direction, onKeyDown, orientation]
  )

  React.useEffect(() => {
    if (!api || !setApi) return
    setApi(api)
  }, [api, setApi])

  React.useEffect(() => {
    if (!api) return
    onSelect(api)
    api.on("reInit", onSelect)
    api.on("select", onSelect)

    return () => {
      api?.off("reInit", onSelect)
      api?.off("select", onSelect)
    }
  }, [api, onSelect])

  // Embla times the glide after a drag by the flick and ignores `duration`,
  // so under reduced motion go straight to where it was heading.
  React.useEffect(() => {
    if (!api || !reducedMotion) return
    const settle = (api: CarouselApi) => {
      api?.internalEngine().scrollBody.useDuration(0)
    }
    api.on("pointerUp", settle)
    return () => {
      api.off("pointerUp", settle)
    }
  }, [api, reducedMotion])

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api: api,
        opts,
        orientation:
          orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        onKeyDown={handleKeyDown}
        className={cn("relative", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, orientation } = useCarousel()

  return (
    <div
      ref={carouselRef}
      className="overflow-hidden"
      data-slot="carousel-content"
    >
      <div
        className={cn(
          "flex",
          orientation === "horizontal"
            ? "-ms-4 touch-pan-y touch-pinch-zoom"
            : "-mt-4 flex-col touch-pan-x touch-pinch-zoom",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  const { orientation } = useCarousel()

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "ps-4" : "pt-4",
        className
      )}
      {...props}
    />
  )
}

// At an end the arrow is only marked disabled: a disabled button would drop
// keyboard focus, and the arrow keys with it.
function CarouselPrevious({
  className,
  variant = "secondary",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        "absolute touch-manipulation",
        orientation === "horizontal"
          ? "inset-y-0 -start-12 my-auto rtl:[&_svg]:rotate-180"
          : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      aria-disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ChevronLeftIcon />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
}

function CarouselNext({
  className,
  variant = "secondary",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        "absolute touch-manipulation",
        orientation === "horizontal"
          ? "inset-y-0 -end-12 my-auto rtl:[&_svg]:rotate-180"
          : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      aria-disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ChevronRightIcon />
      <span className="sr-only">Next slide</span>
    </Button>
  )
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  useCarousel,
}
