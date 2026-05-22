import type { LucideIcon } from "lucide-react"

export interface AnalyticsKpiMetric {
  label: string
  value: string
  delta: string
  trend: "up" | "down"
  icon: LucideIcon
}

export interface LeadSourceDatum {
  name: string
  value: number
}

export interface LeadsOverTimeDatum {
  month: string
  leads: number
  qualified: number
}

export interface SalespersonPerformanceDatum {
  name: string
  won: number
  pipeline: number
}

export interface RecentAnalyticsActivity {
  id: string
  title: string
  at: string
  tone: "positive" | "neutral" | "risk"
}
