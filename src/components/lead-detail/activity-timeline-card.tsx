import { Clock3 } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { LeadActivity } from "@/features/leads"

type ActivityTimelineCardProps = {
  activities: LeadActivity[]
}

export function ActivityTimelineCard({ activities }: ActivityTimelineCardProps) {
  return (
    <Card className="border-slate-200 bg-white shadow-sm">
      <CardHeader>
        <CardTitle>CRM Activity Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="relative space-y-4 border-l border-slate-200 pl-5">
          {activities.map((activity) => (
            <li key={activity.id} className="relative">
              <span className="absolute -left-[1.77rem] top-1.5 size-3 rounded-full border-2 border-white bg-sky-500 shadow" />
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="font-medium text-slate-900">{activity.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{activity.description}</p>
                <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500">
                  <Clock3 className="size-3.5" />
                  {activity.at}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}
