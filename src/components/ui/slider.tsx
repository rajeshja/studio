"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { Minus, Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "./button"
import { Input } from "./input"

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => {
  const { value, onValueChange, min = 0, max = 100, step = 1, disabled } = props;
  const isRange = Array.isArray(value) && value.length > 1;

  const handleMinusClick = () => {
    if (disabled || !onValueChange || !value) return;
    if (isRange) {
      const newValue = Math.max(min, value[0] - step);
      onValueChange([newValue, value[1]]);
    } else {
      const newValue = Math.max(min, (value?.[0] || 0) - step);
      onValueChange([newValue]);
    }
  };

  const handlePlusClick = () => {
    if (disabled || !onValueChange || !value) return;
    if (isRange) {
      const newValue = Math.min(max, value[1] + step);
      onValueChange([value[0], newValue]);
    } else {
      const newValue = Math.min(max, (value?.[0] || 0) + step);
      onValueChange([newValue]);
    }
  };

  const handleInputChange = (index: number, inputValue: string) => {
    if (disabled || !onValueChange || !value) return;
    const parsedValue = parseInt(inputValue, 10);
    if (isNaN(parsedValue)) return;

    const clampedValue = Math.max(min, Math.min(max, parsedValue));

    if (isRange) {
      const newValues = [...value];
      newValues[index] = clampedValue;
      if (index === 0 && newValues[0] > newValues[1]) {
        newValues[1] = newValues[0];
      }
      if (index === 1 && newValues[1] < newValues[0]) {
        newValues[0] = newValues[1];
      }
      onValueChange(newValues);
    } else {
      onValueChange([clampedValue]);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="icon" className="h-6 w-6" onClick={handleMinusClick} disabled={disabled || (value && value[0] <= min)}>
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
        {Array.isArray(value) && value.map((_, i) => (
          <SliderPrimitive.Thumb 
            key={i}
            className="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" 
          />
        ))}
      </SliderPrimitive.Root>
       <Button variant="outline" size="icon" className="h-6 w-6" onClick={handlePlusClick} disabled={disabled || (value && (isRange ? value[1] >= max : value[0] >= max))}>
        <Plus className="h-4 w-4" />
      </Button>
      {Array.isArray(value) && (
        <div className={cn("flex gap-2", isRange ? "w-28" : "w-14")}>
          {value.map((val, index) => (
            <Input
              key={index}
              type="number"
              value={val}
              onChange={(e) => handleInputChange(index, e.target.value)}
              className="h-8 w-14 text-center"
              min={min}
              max={max}
              step={step}
              disabled={disabled}
            />
          ))}
        </div>
      )}
    </div>
  )
})
Slider.displayName = SliderPrimitive.Root.displayName

export { Slider }
