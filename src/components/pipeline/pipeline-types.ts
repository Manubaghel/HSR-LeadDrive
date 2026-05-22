import type { LeadPriority, LeadRecord, LeadSource } from "@/features/leads"

export const pipelineStages = [
  "New",
  "Contacted",
  "Interested",
  "Negotiation",
  "Test Drive",
  "Won",
  "Lost",
] as const

export type PipelineStage = (typeof pipelineStages)[number]

export const pipelineStageLabels: Record<PipelineStage, string> = {
  New: "New Inquiry",
  Contacted: "Initial Contact",
  Interested: "Qualified Interest",
  Negotiation: "Retail Offer",
  "Test Drive": "Demo Scheduled",
  Won: "Booked / Sold",
  Lost: "Lost / Cooling Off",
}

export type PipelineLead = {
  id: string
  name: string
  phone: string
  interestedCar: string
  source: LeadSource
  assignedSalesperson: string
  lastContacted: string
  priority: LeadPriority
  stage: PipelineStage
}

export const leadStatusToStage: Record<LeadRecord["status"], PipelineStage> = {
  New: "New",
  Contacted: "Contacted",
  "Test Drive": "Test Drive",
  Negotiation: "Negotiation",
  Closed: "Won",
}
