import * as React from "react"
import { Tabs as BaseTabs } from "@base-ui/react/tabs"
import { cn } from "@/lib/utils"

function Tabs({ className, ...props }: React.ComponentProps<typeof BaseTabs.Root>) {
  return <BaseTabs.Root className={cn("flex flex-col gap-4", className)} {...props} />
}

function TabsList({ className, ...props }: React.ComponentProps<typeof BaseTabs.List>) {
  return (
    <BaseTabs.List
      className={cn(
        "relative flex w-full gap-1 overflow-x-auto rounded-full border border-border-soft bg-surface p-1 no-scrollbar",
        className
      )}
      {...props}
    />
  )
}

function TabsTab({ className, ...props }: React.ComponentProps<typeof BaseTabs.Tab>) {
  return (
    <BaseTabs.Tab
      className={cn(
        "relative z-10 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-ink-muted outline-none transition-colors",
        "aria-selected:text-background",
        "focus-visible:ring-2 focus-visible:ring-accent",
        className
      )}
      {...props}
    />
  )
}

function TabsIndicator({ className, ...props }: React.ComponentProps<typeof BaseTabs.Indicator>) {
  return (
    <BaseTabs.Indicator
      className={cn(
        "absolute top-1 left-0 h-[calc(100%-8px)] w-(--active-tab-width) translate-x-(--active-tab-left) rounded-full bg-ink transition-all duration-300 ease-out",
        className
      )}
      {...props}
    />
  )
}

function TabsPanel({ className, ...props }: React.ComponentProps<typeof BaseTabs.Panel>) {
  return <BaseTabs.Panel className={cn("outline-none", className)} {...props} />
}

export { Tabs, TabsList, TabsTab, TabsIndicator, TabsPanel }
