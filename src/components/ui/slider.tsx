"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { Minus, Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "./button"

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => {
  const { value, onValueChange, min = 0, max = 100, step = 1, disabled } = props;
  const isRange = Array.isArray(value);

  const handleMinusClick = () => {
    if (disabled || !onValueChange || !value) return;
    if (isRange) {
      // For range sliders, we assume we adjust the first value.
      const newValue = Math.max(min, value[0] - step);
      onValueChange([newValue, value[1]]);
    } else {
      const newValue = Math.max(min, value[0] - step);
      onValueChange([newValue]);
    }
  };

  const handlePlusClick = () => {
    if (disabled || !onValueChange || !value) return;
    if (isRange) {
      // For range sliders, we assume we adjust the second value.
      const newValue = Math.min(max, value[1] + step);
      onValueChange([value[0], newValue]);
    } else {
      const newValue = Math.min(max, value[0] + step);
      onValueChange([newValue]);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="icon" className="h-6 w-6" onClick={handleMinusClick} disabled={disabled}>
        <Minus className="h-4 w-4" />
      </Button>
      <SliderPrimitive.Root
        ref={ref}
        className={cn(
          "relative flex w-full touch-none select-none items-center",
          className
        )}
        {...props}
      >
        <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary">
          <SliderPrimitive.Range className="absolute h-full bg-primary" />
        </SliderPrimitive.Track>
        {isRange ? (
          <>
            <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
            <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
          </>
        ) : (
          <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
        )}
      </SliderPrimitive.Root>
       <Button variant="outline" size="icon" className="h-6 w-6" onClick={handlePlusClick} disabled={disabled}>
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  )
})
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
