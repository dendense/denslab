"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/*
 * Sheet, restyled to Dens-UI. Upstream Dens-UI ships no Sheet, so this one is
 * built from the Dens-UI Dialog: same overlay, same close button, same title
 * type, and the `animate-slide-in` / `animate-slide-out` keyframes from
 * app/globals.css instead of tailwindcss-animate. The panel stays on
 * `bg-background` because the mobile menu in site-header.tsx is meant to be the
 * solid page colour.
 */

const Sheet = SheetPrimitive.Root
const SheetTrigger = SheetPrimitive.Trigger
const SheetClose = SheetPrimitive.Close
const SheetPortal = SheetPrimitive.Portal

function SheetOverlay({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-[rgb(12_11_11/0.42)] backdrop-blur-[2px] data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out",
        className
      )}
      {...props}
    />
  )
}

const sheetVariants = cva(
  "fixed z-50 flex flex-col gap-4 bg-background p-6 text-foreground shadow-raised outline-none data-[state=open]:animate-slide-in data-[state=closed]:animate-slide-out",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 rounded-b-3xl border-b border-border/70 [--dens-slide-from:translateY(-100%)]",
        bottom:
          "inset-x-0 bottom-0 rounded-t-3xl border-t border-border/70 [--dens-slide-from:translateY(100%)]",
        left: "inset-y-0 left-0 h-full w-3/4 border-r border-border/70 sm:max-w-sm [--dens-slide-from:translateX(-100%)]",
        right:
          "inset-y-0 right-0 h-full w-3/4 border-l border-border/70 sm:max-w-sm [--dens-slide-from:translateX(100%)]",
      },
    },
    defaultVariants: {
      side: "right",
    },
  }
)

function SheetContent({
  side = "right",
  className,
  children,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & VariantProps<typeof sheetVariants>) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        className={cn(sheetVariants({ side }), className)}
        {...props}
      >
        {/* `data-sheet-close` is the hook site-header.tsx uses to hide this X. */}
        <SheetPrimitive.Close
          data-sheet-close=""
          data-slot="sheet-close"
          className="absolute right-3 top-3 grid size-8 place-content-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4"
        >
          <XIcon aria-hidden="true" />
          <span className="sr-only">Close</span>
        </SheetPrimitive.Close>
        {children}
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-1.5 text-center sm:text-left", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("text-lg font-semibold leading-tight tracking-[-0.015em] text-foreground", className)}
      {...props}
    />
  )
}

function SheetDescription({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
