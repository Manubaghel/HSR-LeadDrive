export type LeadStatus = "New" | "Contacted" | "Test Drive" | "Negotiation" | "Closed"

export type LeadPriority = "High" | "Medium" | "Low"

export type LeadSource =
  | "OEM Website"
  | "Showroom Walk-in"
  | "Referral"
  | "Marketplace Lead"
  | "Meta Lead Ad"

export type LeadRecord = {
  id: string
  name: string
  phone: string
  interestedCar: string
  source: LeadSource
  status: LeadStatus
  assignedSalesperson: string
  lastContacted: string
  priority: LeadPriority
}

export const mockLeads: LeadRecord[] = [
  {
    id: "LD-3001",
    name: "Rohan Mehta",
    phone: "+1 (415) 882-1022",
    interestedCar: "2026 Honda CR-V EX-L AWD (Stock HN-214)",
    source: "OEM Website",
    status: "New",
    assignedSalesperson: "Ava Johnson",
    lastContacted: "Today, 10:14 AM",
    priority: "High",
  },
  {
    id: "LD-3002",
    name: "Emily Carter",
    phone: "+1 (312) 440-8132",
    interestedCar: "2025 Toyota RAV4 Hybrid XSE",
    source: "Referral",
    status: "Contacted",
    assignedSalesperson: "Noah Patel",
    lastContacted: "Today, 08:52 AM",
    priority: "Medium",
  },
  {
    id: "LD-3003",
    name: "Jason Lin",
    phone: "+1 (206) 339-4920",
    interestedCar: "2025 BMW X3 xDrive30i CPO",
    source: "Marketplace Lead",
    status: "Test Drive",
    assignedSalesperson: "Olivia Brooks",
    lastContacted: "Yesterday, 5:11 PM",
    priority: "High",
  },
  {
    id: "LD-3004",
    name: "Sofia Martinez",
    phone: "+1 (512) 921-5540",
    interestedCar: "2026 Subaru Outback Limited XT",
    source: "Showroom Walk-in",
    status: "Negotiation",
    assignedSalesperson: "Ava Johnson",
    lastContacted: "Yesterday, 2:32 PM",
    priority: "High",
  },
  {
    id: "LD-3005",
    name: "Marcus Green",
    phone: "+1 (702) 771-2044",
    interestedCar: "2025 Ford F-150 Lariat SuperCrew 4x4",
    source: "Meta Lead Ad",
    status: "Contacted",
    assignedSalesperson: "Noah Patel",
    lastContacted: "2 days ago, 6:40 PM",
    priority: "Low",
  },
  {
    id: "LD-3006",
    name: "Priya Nair",
    phone: "+1 (617) 510-6608",
    interestedCar: "2025 Tesla Model Y Long Range AWD",
    source: "OEM Website",
    status: "Closed",
    assignedSalesperson: "Olivia Brooks",
    lastContacted: "2 days ago, 3:26 PM",
    priority: "Medium",
  },
  {
    id: "LD-3007",
    name: "Daniel Ross",
    phone: "+1 (305) 438-3107",
    interestedCar: "2026 Kia Telluride SX Prestige AWD",
    source: "Referral",
    status: "Negotiation",
    assignedSalesperson: "Ava Johnson",
    lastContacted: "3 days ago, 12:08 PM",
    priority: "High",
  },
  {
    id: "LD-3008",
    name: "Leah Turner",
    phone: "+1 (718) 290-3321",
    interestedCar: "2025 Volkswagen Atlas SEL Premium R-Line",
    source: "OEM Website",
    status: "Test Drive",
    assignedSalesperson: "Noah Patel",
    lastContacted: "3 days ago, 10:41 AM",
    priority: "Medium",
  },
]
