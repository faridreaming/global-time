import * as React from "react"
import { Select as BaseSelect } from "@base-ui/react/select"
import { Check, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

function Select(props: React.ComponentProps<typeof BaseSelect.Root>) {
  return <BaseSelect.Root {...props} />
}

function SelectTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseSelect.Trigger>) {
  return (
    <BaseSelect.Trigger
      className={cn(
        "flex w-full items-center justify-between gap-2 rounded-xl border border-border-soft bg-surface px-4 py-3 text-sm font-medium text-ink",
        "outline-none transition-colors hover:border-ink-faint focus-visible:ring-2 focus-visible:ring-accent",
        "data-[popup-open]:border-accent",
        className
      )}
      {...props}
    >
      {children}
      <BaseSelect.Icon className="text-ink-muted">
        <ChevronDown className="size-4" />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  )
}

function SelectValue(props: React.ComponentProps<typeof BaseSelect.Value>) {
  return <BaseSelect.Value {...props} />
}

function SelectPortal({ children, ...props }: React.ComponentProps<typeof BaseSelect.Portal>) {
  return (
    <BaseSelect.Portal {...props}>
      <BaseSelect.Positioner sideOffset={8} className="z-50 outline-none">
        <BaseSelect.Popup
          className={cn(
            "max-h-80 w-(--anchor-width) min-w-48 overflow-y-auto rounded-xl border border-border-soft bg-surface-2 p-1 shadow-2xl shadow-black/40",
            "origin-(--transform-origin) transition-[transform,opacity] data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0"
          )}
        >
          {children}
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  )
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseSelect.Item>) {
  return (
    <BaseSelect.Item
      className={cn(
        "flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm text-ink outline-none",
        "data-[highlighted]:bg-surface data-[highlighted]:text-ink",
        className
      )}
      {...props}
    >
      <BaseSelect.ItemText>{children}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator>
        <Check className="size-4 text-accent" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  )
}

function SelectGroup(props: React.ComponentProps<typeof BaseSelect.Group>) {
  return <BaseSelect.Group {...props} />
}

function SelectGroupLabel({
  className,
  ...props
}: React.ComponentProps<typeof BaseSelect.GroupLabel>) {
  return (
    <BaseSelect.GroupLabel
      className={cn("px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wide text-ink-faint", className)}
      {...props}
    />
  )
}

export {
  Select,
  SelectTrigger,
  SelectValue,
  SelectPortal,
  SelectItem,
  SelectGroup,
  SelectGroupLabel,
}
