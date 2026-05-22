import { Badge } from "@/components/ui/badge"
import type { LeadStatus } from "@/features/leads"
import { cn } from "@/lib/utils"

const statusStyles: Record<LeadStatus, string> = {
  New: "bg-sky-100 text-sky-800",
  Contacted: "bg-indigo-100 text-indigo-800",
  "Test Drive": "bg-violet-100 text-violet-800",
  Negotiation: "bg-amber-100 text-amber-900",
  Closed: "bg-emerald-100 text-emerald-800",
}

const statusLabel: Record<LeadStatus, string> = {
  New: "New Inquiry",
  Contacted: "First Contact",
  "Test Drive": "Demo Scheduled",
  Negotiation: "Retail Offer",
  Closed: "Booked / Delivered",
}

type LeadStatusBadgeProps = {
  status: LeadStatus
}

export function LeadStatusBadge({ status }: LeadStatusBadgeProps) {
  return (
    <Badge className={cn("border-0 font-medium", statusStyles[status])}>{statusLabel[status]}</Badge>
  )
}
