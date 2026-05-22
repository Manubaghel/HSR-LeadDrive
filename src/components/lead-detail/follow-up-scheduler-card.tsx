import { useState } from "react"
import { CalendarCheck2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type FollowUpSchedulerCardProps = {
  phone: string
  email: string
}

export function FollowUpSchedulerCard({
  phone,
  email,
}: FollowUpSchedulerCardProps) {
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [channel, setChannel] = useState("Call")
  const [goal, setGoal] = useState("Confirm test-drive appointment")

  return (
    <Card className="border-slate-200 bg-white shadow-sm">
      <CardHeader>
        <CardTitle>Next Touchpoint Planner</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="grid gap-3">
          <label className="space-y-1">
            <span className="text-xs text-muted-foreground">Date</span>
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 px-3 outline-none focus-visible:ring-2 focus-visible:ring-sky-200"
            />
          </label>

          <label className="space-y-1">
            <span className="text-xs text-muted-foreground">Time</span>
            <input
              type="time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 px-3 outline-none focus-visible:ring-2 focus-visible:ring-sky-200"
            />
          </label>

          <label className="space-y-1">
            <span className="text-xs text-muted-foreground">Channel</span>
            <select
              value={channel}
              onChange={(event) => setChannel(event.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 px-3 outline-none focus-visible:ring-2 focus-visible:ring-sky-200"
            >
              <option>Call</option>
              <option>WhatsApp</option>
              <option>Email</option>
              <option>Showroom</option>
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-xs text-muted-foreground">Follow-up Goal</span>
            <select
              value={goal}
              onChange={(event) => setGoal(event.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 px-3 outline-none focus-visible:ring-2 focus-visible:ring-sky-200"
            >
              <option>Confirm test-drive appointment</option>
              <option>Collect trade-in details and VIN</option>
              <option>Share finance pre-approval checklist</option>
              <option>Review retail offer and payment plan</option>
              <option>Coordinate delivery and paperwork</option>
            </select>
          </label>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
          <p className="mb-1 font-medium text-slate-800">Customer Contact Snapshot</p>
          <p>Primary: {phone}</p>
          <p>Email: {email}</p>
          <p className="mt-1 text-slate-500">Goal: {goal}</p>
        </div>

        <Button className="w-full">
          <CalendarCheck2 className="size-4" />
          Schedule CRM Follow-up
        </Button>
      </CardContent>
    </Card>
  )
}
