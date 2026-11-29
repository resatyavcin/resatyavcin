"use client"

import * as React from "react"
import { Slot } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const pressableVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center select-none",
    "touch-manipulation outline-none",
    "transition-[transform,opacity,background-color,box-shadow] duration-150 ease-out",
    "active:scale-[0.88] active:opacity-70",
    "focus-visible:ring-2 focus-visible:ring-indigo/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-40",
  ].join(" "),
  {
    variants: {
      variant: {
        plain: "",
        indigo:
          "rounded-full bg-indigo-muted text-indigo active:bg-indigo/25",
        ghost:
          "rounded-full text-foreground active:bg-muted",
        muted:
          "rounded-full bg-muted text-muted-foreground active:bg-muted/70",
      },
      size: {
        default: "size-10",
        sm: "size-8",
        lg: "size-12",
        auto: "",
      },
    },
    defaultVariants: {
      variant: "plain",
      size: "default",
    },
  }
)

type PressableProps = React.ComponentProps<"button"> &
  VariantProps<typeof pressableVariants> & {
    asChild?: boolean
  }

function Pressable({
  className,
  variant,
  size,
  asChild = false,
  type = "button",
  ...props
}: PressableProps) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="pressable"
      type={asChild ? undefined : type}
      className={cn(pressableVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Pressable, pressableVariants }
