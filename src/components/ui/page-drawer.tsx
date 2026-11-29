"use client"

import { useId } from "react"
import { Drawer as DrawerPrimitive } from "vaul"
import { X } from "lucide-react"
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerOverlay,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Pressable } from "@/components/ui/pressable"

/**
 * Full-height Vaul sheet with background scaling and safe-area spacing.
 * Stays open while the wizard pages through steps inside.
 * Pass nested when opening from inside another PageDrawer.
 */
export function PageDrawer({
  open,
  onOpenChange,
  title,
  description,
  stepIndex,
  stepCount,
  nested = false,
  trigger,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  stepIndex?: number
  stepCount?: number
  nested?: boolean
  trigger?: React.ReactElement
  children: React.ReactNode
}) {
  const descriptionId = useId()
  const Root = nested ? DrawerPrimitive.NestedRoot : Drawer
  const zOverlay = nested ? "z-[60]" : "z-50"
  const zContent = nested ? "z-[60]" : "z-50"

  return (
    <Root
      open={open}
      onOpenChange={onOpenChange}
      shouldScaleBackground={!nested}
      setBackgroundColorOnScale={!nested}
    >
      {trigger ? <DrawerTrigger asChild>{trigger}</DrawerTrigger> : null}
      <DrawerPortal>
        <DrawerOverlay
          className={`bg-black/40 supports-backdrop-filter:backdrop-blur-none ${zOverlay}`}
        />
        <DrawerPrimitive.Content
          aria-describedby={description ? descriptionId : undefined}
          data-slot="drawer-content"
          className={`fixed inset-x-0 bottom-0 mt-0 flex h-auto max-h-none flex-col overflow-hidden rounded-t-[10px] bg-muted outline-none top-[calc(env(safe-area-inset-top)+2.5rem)] ${zContent}`}
        >
          <div
            data-page-drawer-scroll=""
            className="flex min-h-0 flex-1 flex-col overflow-y-auto rounded-t-[10px] bg-background px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4"
          >
            <div
              className="mx-auto mb-5 h-1.5 w-12 shrink-0 rounded-full bg-muted-foreground/30"
              aria-hidden
            />
            <div className="mx-auto w-full max-w-md">
              {stepIndex != null && stepCount != null ? (
                <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground">
                  {stepIndex} / {stepCount}
                </p>
              ) : null}
              <div className="flex items-center justify-between gap-4">
                <DrawerTitle className="font-display text-lg font-bold tracking-tight text-foreground">
                  {title}
                </DrawerTitle>
                <DrawerClose asChild>
                  <Pressable variant="muted" size="sm" aria-label="Kapat">
                    <X className="size-4" aria-hidden />
                  </Pressable>
                </DrawerClose>
              </div>
              {description ? (
                <DrawerDescription id={descriptionId} className="mb-5 mt-1 text-sm text-muted-foreground">
                  {description}
                </DrawerDescription>
              ) : (
                <div className="mb-5" />
              )}
              {children}
            </div>
          </div>
        </DrawerPrimitive.Content>
      </DrawerPortal>
    </Root>
  )
}
