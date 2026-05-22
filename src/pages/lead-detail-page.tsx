import { useParams } from "react-router-dom"
import { ArrowLeft, SearchX } from "lucide-react"
import { Link } from "react-router-dom"

import { PageTransition } from "@/components/common"
import { ActivityTimelineCard, AiRecommendationCard, ContactActions, CustomerInfoCard, FollowUpSchedulerCard, NotesSectionCard } from "@/components/lead-detail"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EmptyState } from "@/components/ui/empty-state"
import { getLeadDetailById } from "@/features/leads"

export function LeadDetailPage() {
  const { id } = useParams()
  const lead = id ? getLeadDetailById(id) : undefined

  if (!lead) {
    return (
      <Card className="bg-background shadow-sm">
        <CardHeader>
          <CardTitle>Lead Details</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            icon={SearchX}
            title="Lead Not Found"
            description={`No lead details are available for id: ${id}`}
            action={
              <Button variant="outline" render={<Link to="/leads" />}>
                Back To Leads
              </Button>
            }
          />
        </CardContent>
      </Card>
    )
  }

  return (
    <PageTransition>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Button variant="ghost" size="sm" className="mb-2" render={<Link to="/leads" />}>
            <ArrowLeft className="size-4" />
            Back to Leads
          </Button>
          <h1 className="text-2xl font-semibold tracking-tight">Lead Details</h1>
          <p className="text-sm text-muted-foreground">
            Complete CRM timeline, advisor notes, and next operational actions.
          </p>
        </div>
        <ContactActions phone={lead.phone} whatsapp={lead.whatsapp} email={lead.email} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          <CustomerInfoCard lead={lead} />
          <ActivityTimelineCard activities={lead.activities} />
          <NotesSectionCard seedNotes={lead.notes} />
        </div>

        <div className="space-y-4">
          <FollowUpSchedulerCard phone={lead.phone} email={lead.email} />
          <AiRecommendationCard recommendation={lead.aiRecommendation} />
        </div>
      </div>
    </PageTransition>
  )
}
