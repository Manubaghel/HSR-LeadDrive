import { mockLeads, type LeadPriority, type LeadSource, type LeadStatus } from "./mock-leads"

export type LeadActivity = {
  id: string
  title: string
  description: string
  at: string
}

export type LeadNote = {
  id: string
  author: string
  at: string
  content: string
}

export type LeadDetail = {
  id: string
  name: string
  initials: string
  phone: string
  whatsapp: string
  email: string
  interestedCar: string
  budget: string
  source: LeadSource
  status: LeadStatus
  priority: LeadPriority
  assignedSalesperson: string
  lastContacted: string
  city: string
  activities: LeadActivity[]
  notes: LeadNote[]
  aiRecommendation: {
    summary: string
    nextBestAction: string
    confidence: number
    suggestions: string[]
  }
}

const leadDetails: LeadDetail[] = [
  {
    id: "LD-3001",
    name: "Rohan Mehta",
    initials: "RM",
    phone: "+1 (415) 882-1022",
    whatsapp: "+14158821022",
    email: "rohan.mehta@example.com",
    interestedCar: "2026 Honda CR-V EX-L AWD (Stock HN-214)",
    budget: "$39,000 - $45,000",
    source: "OEM Website",
    status: "New",
    priority: "High",
    assignedSalesperson: "Ava Johnson",
    lastContacted: "Today, 10:14 AM",
    city: "San Jose",
    activities: [
      {
        id: "a1",
        title: "Digital Lead Captured",
        description: "OEM form submitted for CR-V EX-L with trade-in checkbox marked.",
        at: "Today, 09:08 AM",
      },
      {
        id: "a2",
        title: "First Response Call Attempt",
        description: "Call went to voicemail. Callback script A and text fallback sent.",
        at: "Today, 10:14 AM",
      },
      {
        id: "a3",
        title: "Vehicle + Payment Link Shared",
        description: "Sent inventory photos, payment estimator, and protection package options.",
        at: "Today, 10:22 AM",
      },
      {
        id: "a4",
        title: "Appointment Soft-Hold Created",
        description: "Tentative 3:30 PM demo slot held pending customer confirmation.",
        at: "Today, 11:01 AM",
      },
    ],
    notes: [
      {
        id: "n1",
        author: "Ava Johnson",
        at: "Today, 10:25 AM",
        content: "Customer asked for monthly payment around $650 and wants to include trade value.",
      },
      {
        id: "n2",
        author: "Ava Johnson",
        at: "Today, 11:10 AM",
        content: "Comparing RAV4 Hybrid and CR-V. Strong interest if trade appraisal is above expectation.",
      },
    ],
    aiRecommendation: {
      summary:
        "Lead intent is high with clear payment expectations and active model comparison behavior.",
      nextBestAction:
        "Confirm demo appointment and prepare a pre-appraisal checklist before showroom arrival.",
      confidence: 91,
      suggestions: [
        "Send side-by-side CR-V vs RAV4 ownership-cost comparison.",
        "Pre-qualify with two lender tiers before the visit to shorten desk time.",
        "Offer same-day appraisal lane slot to prevent trade-value objection delays.",
      ],
    },
  },
]

export function getLeadDetailById(id: string): LeadDetail | undefined {
  const directMatch = leadDetails.find((lead) => lead.id === id)
  if (directMatch) {
    return directMatch
  }

  const listLead = mockLeads.find((lead) => lead.id === id)
  if (!listLead) {
    return undefined
  }

  const initials = listLead.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()

  return {
    id: listLead.id,
    name: listLead.name,
    initials,
    phone: listLead.phone,
    whatsapp: listLead.phone.replace(/\D/g, ""),
    email: `${listLead.name.toLowerCase().replace(/\s+/g, ".")}@example.com`,
    interestedCar: listLead.interestedCar,
    budget: "$35,000 - $60,000",
    source: listLead.source,
    status: listLead.status,
    priority: listLead.priority,
    assignedSalesperson: listLead.assignedSalesperson,
    lastContacted: listLead.lastContacted,
    city: "Bay Area",
    activities: [
      {
        id: "f1",
        title: "Lead Routed To CRM Queue",
        description: "Lead synced from listing pipeline and assigned to advisor.",
        at: listLead.lastContacted,
      },
      {
        id: "f2",
        title: "Qualification Fields Pending",
        description: "Purchase timeline, trade-in, and payment preference still incomplete.",
        at: listLead.lastContacted,
      },
    ],
    notes: [
      {
        id: "fn1",
        author: listLead.assignedSalesperson,
        at: listLead.lastContacted,
        content: "Update CRM after next touchpoint with timeline, decision-maker, and budget notes.",
      },
    ],
    aiRecommendation: {
      summary: "Lead has basic profile data but insufficient workflow milestones logged.",
      nextBestAction: "Complete a structured discovery call and lock a concrete next step.",
      confidence: 68,
      suggestions: [
        "Confirm trade-in status and payoff details if applicable.",
        "Capture preferred monthly payment range and down payment.",
        "Schedule either a demo drive or virtual walkaround within 24 hours.",
      ],
    },
  }
}
