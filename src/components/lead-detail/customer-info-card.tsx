import { MapPin, UserRound } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { LeadDetail } from "@/features/leads"

import { LeadStatusBadge } from "./lead-status-badge"
import { PriorityIndicator } from "./priority-indicator"

type CustomerInfoCardProps = {
  lead: LeadDetail
}

export function CustomerInfoCard({ lead }: CustomerInfoCardProps) {
  return (
    <Card className="border-slate-200 bg-white shadow-sm">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar size="lg">
            <AvatarFallback>{lead.initials}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-xl">{lead.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{lead.id}</p>
          </div>
        </div>

        <div className="space-y-1 text-right">
          <LeadStatusBadge status={lead.status} />
          <div>
            <PriorityIndicator priority={lead.priority} />
          </div>
        </div>
      </CardHeader>

      <CardContent className="grid gap-3 text-sm md:grid-cols-2">
        <InfoRow label="Vehicle Inquiry" value={lead.interestedCar} />
        <InfoRow label="Budget Band" value={lead.budget} />
        <InfoRow label="Lead Source" value={lead.source} />
        <InfoRow label="Sales Advisor" value={lead.assignedSalesperson} />
        <InfoRow label="Last Activity" value={lead.lastContacted} />
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="mb-1 text-xs text-muted-foreground">Location</p>
          <p className="inline-flex items-center gap-1.5 font-medium text-slate-900">
            <MapPin className="size-3.5 text-slate-500" />
            {lead.city}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

type InfoRowProps = {
  label: string
  value: string
}

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
      <p className="mb-1 text-xs text-muted-foreground">{label}</p>
      <p className="inline-flex items-center gap-1.5 font-medium text-slate-900">
        <UserRound className="size-3.5 text-slate-500" />
        {value}
      </p>
    </div>
  )
}
