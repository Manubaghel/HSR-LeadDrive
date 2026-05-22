import { Activity, Clock3, Target, TrendingUp } from "lucide-react"

import type {
  AnalyticsKpiMetric,
  LeadSourceDatum,
  LeadsOverTimeDatum,
  RecentAnalyticsActivity,
  SalespersonPerformanceDatum,
} from "@/features/analytics/types/analytics-dashboard"

export const analyticsKpis: AnalyticsKpiMetric[] = [
  {
    label: "Total Leads",
    value: "3,482",
    delta: "+11.2% MoM",
    trend: "up",
    icon: Activity,
  },
  {
    label: "Qualified Leads",
    value: "1,236",
    delta: "+7.9% MoM",
    trend: "up",
    icon: Target,
  },
  {
    label: "Win Rate",
    value: "28.4%",
    delta: "+2.3% QoQ",
    trend: "up",
    icon: TrendingUp,
  },
  {
    label: "Avg Sales Cycle",
    value: "17 days",
    delta: "-1.8 days",
    trend: "down",
    icon: Clock3,
  },
]

export const leadSourceData: LeadSourceDatum[] = [
  { name: "Website", value: 38 },
  { name: "Referrals", value: 24 },
  { name: "Facebook Ads", value: 16 },
  { name: "Instagram", value: 12 },
  { name: "Walk-ins", value: 10 },
]

export const leadSourceColors = ["#0284c7", "#4f46e5", "#f59e0b", "#14b8a6", "#e11d48"]

export const leadsOverTimeData: LeadsOverTimeDatum[] = [
  { month: "Jan", leads: 220, qualified: 84 },
  { month: "Feb", leads: 260, qualified: 102 },
  { month: "Mar", leads: 294, qualified: 121 },
  { month: "Apr", leads: 328, qualified: 136 },
  { month: "May", leads: 367, qualified: 151 },
  { month: "Jun", leads: 402, qualified: 168 },
]

export const salespersonPerformanceData: SalespersonPerformanceDatum[] = [
  { name: "Ava", won: 34, pipeline: 82 },
  { name: "Noah", won: 29, pipeline: 75 },
  { name: "Olivia", won: 31, pipeline: 79 },
  { name: "Mina", won: 26, pipeline: 68 },
  { name: "Arjun", won: 22, pipeline: 61 },
]

export const recentAnalyticsActivities: RecentAnalyticsActivity[] = [
  {
    id: "act-1",
    title: "Ava moved LD-3009 to Negotiation",
    at: "10 min ago",
    tone: "positive",
  },
  {
    id: "act-2",
    title: "Noah scheduled test drive for LD-3018",
    at: "22 min ago",
    tone: "neutral",
  },
  {
    id: "act-3",
    title: "High-value lead from referrals channel created",
    at: "45 min ago",
    tone: "positive",
  },
  {
    id: "act-4",
    title: "LD-2997 marked Lost after final follow-up",
    at: "1h ago",
    tone: "risk",
  },
  {
    id: "act-5",
    title: "Olivia closed LD-2988 ($54k)",
    at: "2h ago",
    tone: "positive",
  },
]

export const aiInsights: string[] = [
  "Referral leads are converting 1.6x better than paid social this month.",
  "Leads in 'Interested' for over 5 days have a 34% lower win probability.",
  "Ava and Olivia outperform on high-ticket EV models; route premium leads accordingly.",
  "Suggested play: trigger automated WhatsApp touchpoint within 30 minutes of first inquiry.",
]
