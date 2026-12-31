import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  // Only the thumbs have the slider role, so the root group can't take this.
  "aria-valuetext": ariaValueText,
  ...props
}: SliderPrimitive.Root.Props) {
  const _values = Array.isArray(value)
    ? value
    : typeof value === "number"
      ? [value]
      : Array.isArray(defaultValue)
        ? defaultValue
        : typeof defaultValue === "number"
          ? [defaultValue]
          : [min, max]

  return (
    <SliderPrimitive.Root
      className={cn("w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue ?? _values}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className="relative flex min-h-6 w-full touch-none items-center select-none pointer-coarse:min-h-control-touch data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:min-w-6 data-vertical:w-auto data-vertical:flex-col pointer-coarse:data-vertical:min-w-10">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-full bg-foreground/10 select-none data-horizontal:h-1 data-horizontal:w-full data-vertical:h-full data-vertical:w-1 forced-colors:outline forced-colors:outline-[CanvasText]"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-primary select-none forced-colors:bg-[Highlight] data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            index={index}
            aria-label={props["aria-label"]}
            aria-labelledby={props["aria-labelledby"]}
            aria-describedby={props["aria-describedby"]}
            aria-valuetext={ariaValueText}
            // Between two thumbs the hit area stops at each circle, or one
            // would cover the other when they sit close. The control takes a
            // press in the gap and gives it to the nearer thumb.
            className={cn(
              "relative block size-4 shrink-0 rounded-full border border-primary bg-primary transition-none select-none forced-colors:bg-[CanvasText] after:absolute after:-inset-1.25 pointer-coarse:after:-inset-3.25 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-solid has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
              index > 0 &&
                "data-horizontal:after:-start-px data-vertical:after:-bottom-px",
              index < _values.length - 1 &&
                "data-horizontal:after:-end-px data-vertical:after:-top-px"
            )}
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
