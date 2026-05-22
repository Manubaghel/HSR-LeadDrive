import type { LeadPriority } from "@/features/leads"
import { cn } from "@/lib/utils"

const priorityDotStyles: Record<LeadPriority, string> = {
  High: "bg-rose-500",
  Medium: "bg-amber-500",
  Low: "bg-emerald-500",
}

type PriorityIndicatorProps = {
  priority: LeadPriority
}

export function PriorityIndicator({ priority }: PriorityIndicatorProps) {
  return (
    <div className="inline-flex items-center gap-2">
      <span className={cn("size-2.5 rounded-full", priorityDotStyles[priority])} />
      <span className="text-sm font-medium">{priority}</span>
    </div>
  )
}
