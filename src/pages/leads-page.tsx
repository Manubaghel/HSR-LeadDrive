import { useMemo, useState } from "react"
import { Eye, Filter, PhoneCall, Search, SearchX, Sparkles, SquarePen } from "lucide-react"

import { PageHero, PageTransition } from "@/components/common"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EmptyState } from "@/components/ui/empty-state"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  mockLeads,
  type LeadSource,
  type LeadPriority,
  type LeadStatus,
} from "@/features/leads"
import { cn } from "@/lib/utils"

const allStatus = "All Statuses"
const allSource = "All Sources"
const allPriority = "All Priorities"

const statusOptions = [
  allStatus,
  "New",
  "Contacted",
  "Test Drive",
  "Negotiation",
  "Closed",
] as const
const sourceOptions = [
  allSource,
  "OEM Website",
  "Showroom Walk-in",
  "Referral",
  "Marketplace Lead",
  "Meta Lead Ad",
] as const
const priorityOptions = [allPriority, "High", "Medium", "Low"] as const

const statusBadgeClasses: Record<LeadStatus, string> = {
  New: "bg-sky-100 text-sky-800",
  Contacted: "bg-indigo-100 text-indigo-800",
  "Test Drive": "bg-violet-100 text-violet-800",
  Negotiation: "bg-amber-100 text-amber-900",
  Closed: "bg-emerald-100 text-emerald-800",
}

const statusDisplayLabels: Record<LeadStatus, string> = {
  New: "New Inquiry",
  Contacted: "First Contact",
  "Test Drive": "Demo Scheduled",
  Negotiation: "Retail Offer",
  Closed: "Booked / Delivered",
}

const sourceDisplayLabels: Record<LeadSource, string> = {
  "OEM Website": "OEM Website",
  "Showroom Walk-in": "Showroom Walk-in",
  Referral: "Referral",
  "Marketplace Lead": "Marketplace Lead",
  "Meta Lead Ad": "Meta Lead Ad",
}

const priorityClasses: Record<LeadPriority, string> = {
  High: "bg-rose-500",
  Medium: "bg-amber-500",
  Low: "bg-emerald-500",
}

export function LeadsPage() {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<(typeof statusOptions)[number]>(allStatus)
  const [source, setSource] = useState<(typeof sourceOptions)[number]>(allSource)
  const [priority, setPriority] = useState<(typeof priorityOptions)[number]>(allPriority)

  const filteredLeads = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return mockLeads.filter((lead) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        lead.name.toLowerCase().includes(normalizedSearch) ||
        lead.phone.toLowerCase().includes(normalizedSearch) ||
        lead.interestedCar.toLowerCase().includes(normalizedSearch)

      const matchesStatus = status === allStatus || lead.status === status
      const matchesSource = source === allSource || lead.source === source
      const matchesPriority = priority === allPriority || lead.priority === priority

      return matchesSearch && matchesStatus && matchesSource && matchesPriority
    })
  }, [priority, search, source, status])

  const activeFilters =
    (search.trim().length > 0 ? 1 : 0) +
    (status !== allStatus ? 1 : 0) +
    (source !== allSource ? 1 : 0) +
    (priority !== allPriority ? 1 : 0)

  function clearAllFilters() {
    setSearch("")
    setStatus(allStatus)
    setSource(allSource)
    setPriority(allPriority)
  }

  return (
    <PageTransition>
      <PageHero
        icon={Sparkles}
        eyebrow="Leads"
        title="Retail Opportunity Queue"
        description="Track showroom and digital inquiries with CRM-stage visibility and advisor ownership."
        actions={
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-medium">
              {filteredLeads.length} records
            </Badge>
            <Badge className="bg-slate-900 text-white hover:bg-slate-900">
              <Sparkles className="size-3.5" />
              {activeFilters} filters
            </Badge>
          </div>
        }
      />

      <Card className="border-slate-200 bg-white shadow-sm">
      <CardHeader className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>Filter Opportunities</CardTitle>
        </div>

        <div className="grid gap-3 lg:grid-cols-[1.3fr_repeat(3,minmax(0,1fr))]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search customer, phone, vehicle, or stock..."
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm outline-none transition-all duration-200 focus:bg-white focus-visible:ring-2 focus-visible:ring-sky-200"
            />
          </div>

          <select
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as (typeof statusOptions)[number])
            }
            className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-sky-200"
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option === allStatus ? option : statusDisplayLabels[option]}
              </option>
            ))}
          </select>

          <select
            value={source}
            onChange={(event) =>
              setSource(event.target.value as (typeof sourceOptions)[number])
            }
            className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-sky-200"
          >
            {sourceOptions.map((option) => (
              <option key={option} value={option}>
                {option === allSource ? option : sourceDisplayLabels[option]}
              </option>
            ))}
          </select>

          <select
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as (typeof priorityOptions)[number])
            }
            className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-sky-200"
          >
            {priorityOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Prioritize BDC and showroom follow-ups by stage, source, and urgency.
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="size-3.5" />
              Saved View
            </Button>
            <Button variant="ghost" size="sm" onClick={clearAllFilters}>
              Reset
            </Button>
          </div>
        </div>

        {filteredLeads.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No Leads Match Your Filters"
            description="Try clearing one or more filters, or broaden your search query to see available leads."
            action={
              <Button variant="outline" onClick={clearAllFilters}>
                Clear Filters
              </Button>
            }
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Vehicle Inquiry</TableHead>
                <TableHead>Lead Source</TableHead>
                <TableHead>CRM Stage</TableHead>
                <TableHead>Sales Advisor</TableHead>
                <TableHead>Last Activity</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.map((lead) => (
                <TableRow key={lead.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-slate-900">{lead.name}</p>
                      <p className="text-xs text-muted-foreground">{lead.id}</p>
                    </div>
                  </TableCell>
                  <TableCell>{lead.phone}</TableCell>
                  <TableCell>{lead.interestedCar}</TableCell>
                  <TableCell>{sourceDisplayLabels[lead.source]}</TableCell>
                  <TableCell>
                    <Badge
                      className={cn(
                        "border-0 font-medium hover:opacity-90",
                        statusBadgeClasses[lead.status]
                      )}
                    >
                      {statusDisplayLabels[lead.status]}
                    </Badge>
                  </TableCell>
                  <TableCell>{lead.assignedSalesperson}</TableCell>
                  <TableCell className="text-muted-foreground">{lead.lastContacted}</TableCell>
                  <TableCell>
                    <div className="inline-flex items-center gap-2">
                      <span
                        className={cn(
                          "size-2.5 rounded-full",
                          priorityClasses[lead.priority]
                        )}
                      />
                      <span className="font-medium">{lead.priority}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon-sm" aria-label="View Lead">
                        <Eye />
                      </Button>
                      <Button variant="ghost" size="icon-sm" aria-label="Call Lead">
                        <PhoneCall />
                      </Button>
                      <Button variant="ghost" size="icon-sm" aria-label="Edit Lead">
                        <SquarePen />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
      </Card>
    </PageTransition>
  )
}
