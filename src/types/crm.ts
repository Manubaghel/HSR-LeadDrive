export type LeadStatus = "New" | "Qualified" | "Proposal" | "Won" | "Lost"

export type LeadOwner = {
  name: string
  initials: string
}

export type Lead = {
  id: string
  contact: string
  company: string
  vehicleInquiry: string
  leadCategory: string
  inquiryLabels: string[]
  status: LeadStatus
  value: number
  lastTouch: string
  nextAction: string
  owner: LeadOwner
}

export type MetricTrend = "up" | "down"

export type KpiMetric = {
  label: string
  value: string
  delta: string
  trend: MetricTrend
}

export type PipelinePoint = {
  month: string
  qualified: number
  proposal: number
  won: number
}

export type FunnelStep = {
  label: string
  ratio: number
}

export type DealershipActivityTone = "positive" | "neutral" | "warning" | "critical"

export interface DealershipActivity {
  id: string
  title: string
  detail: string
  time: string
  salesperson: string
  tone: DealershipActivityTone
}

export interface FollowUpItem {
  id: string
  leadName: string
  vehicle: string
  channel: "Call" | "WhatsApp" | "Email"
  purpose: string
  customerState: string
  dueAt: string
  sla: string
  owner: string
}

export interface TestDriveItem {
  id: string
  leadName: string
  vehicle: string
  slot: string
  route: string
  advisor: string
  status: "Confirmed" | "Pending"
}

export interface HotLeadItem {
  id: string
  leadName: string
  vehicle: string
  score: number
  tags: string[]
  owner: string
}

export interface OverdueAlertItem {
  id: string
  leadName: string
  vehicle: string
  overdueBy: string
  reason: string
  owner: string
}

export interface ConversionInsight {
  id: string
  label: string
  value: string
  delta: string
}
