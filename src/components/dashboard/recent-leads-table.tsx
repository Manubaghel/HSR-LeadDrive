import { motion } from "framer-motion"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Lead, LeadStatus } from "@/types/crm"

type RecentLeadsTableProps = {
  leads: Lead[]
}

const statusToVariant: Record<LeadStatus, "default" | "secondary" | "outline"> = {
  New: "outline",
  Qualified: "secondary",
  Proposal: "default",
  Won: "default",
  Lost: "outline",
}

const statusBadgeStyles: Record<LeadStatus, string> = {
  New: "border-sky-200 bg-sky-50 text-sky-700",
  Qualified: "border-indigo-200 bg-indigo-50 text-indigo-700",
  Proposal: "border-amber-200 bg-amber-50 text-amber-800",
  Won: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Lost: "border-rose-200 bg-rose-50 text-rose-700",
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

export function RecentLeadsTable({ leads }: RecentLeadsTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="min-w-0 h-fit w-full self-start overflow-hidden"
    >
      <Card className="min-w-0 h-fit w-full overflow-hidden bg-background/85 shadow-sm transition-shadow duration-300 hover:shadow-md">
        <CardHeader className="pb-2">
          <CardTitle>Active Retail Opportunities</CardTitle>
          <p className="text-xs leading-relaxed text-slate-500">
            Live showroom and digital opportunities with F&I, trade-in, and next-step context.
          </p>
        </CardHeader>
        <CardContent className="max-h-[420px] overflow-y-auto overflow-x-auto">
          <Table className="w-full min-w-245 [&_th]:h-9 [&_th]:px-3 [&_th]:text-[11px] [&_th]:font-semibold [&_th]:tracking-wide [&_th]:text-slate-500 [&_th]:uppercase [&_td]:px-3 [&_td]:py-2.5 [&_td]:align-top">
            <TableHeader>
              <TableRow>
                <TableHead>Lead / Vehicle</TableHead>
                <TableHead>CRM Tags</TableHead>
                <TableHead>CRM Stage</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Sales Owner</TableHead>
                <TableHead>Next Action</TableHead>
                <TableHead>Last Activity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.map((lead) => (
                <TableRow key={lead.id} className="transition-colors duration-200 hover:bg-sky-50/40">
                  <TableCell>
                    <p className="text-sm leading-5 font-semibold text-slate-900">{lead.contact}</p>
                    <p className="text-xs leading-5 font-medium text-slate-600">{lead.vehicleInquiry}</p>
                    <p className="text-xs leading-5 text-muted-foreground">
                      {lead.company} | {lead.leadCategory}
                    </p>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {lead.inquiryLabels.map((label) => (
                        <Badge key={label} variant="outline" className="border-slate-200 bg-slate-50 text-slate-700">
                          {label}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={statusToVariant[lead.status]}
                      className={statusBadgeStyles[lead.status]}
                      title={`Status: ${lead.status}`}
                    >
                      {lead.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm font-semibold text-slate-800">
                    {currencyFormatter.format(lead.value)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar size="sm">
                        <AvatarFallback>{lead.owner.initials}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-slate-700">{lead.owner.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="wrap-break-word leading-5 text-slate-700">{lead.nextAction}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{lead.lastTouch}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </motion.div>
  )
}
