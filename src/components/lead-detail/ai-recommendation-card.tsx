import { Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { LeadDetail } from "@/features/leads"

type AiRecommendationCardProps = {
  recommendation: LeadDetail["aiRecommendation"]
}

export function AiRecommendationCard({ recommendation }: AiRecommendationCardProps) {
  return (
    <Card className="border-slate-200 bg-gradient-to-b from-white to-sky-50 shadow-sm">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="inline-flex items-center gap-2">
          <Sparkles className="size-4 text-sky-600" />
          AI Sales Coach
        </CardTitle>
        <Badge variant="outline">{recommendation.confidence}% confidence</Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-slate-700">{recommendation.summary}</p>

        <div className="rounded-lg border border-sky-200 bg-white/75 p-3">
          <p className="text-xs text-muted-foreground">Next Best CRM Action</p>
          <p className="mt-1 text-sm font-medium text-slate-900">
            {recommendation.nextBestAction}
          </p>
        </div>

        <ul className="space-y-2 text-sm text-slate-700">
          {recommendation.suggestions.map((suggestion) => (
            <li key={suggestion} className="flex items-start gap-2">
              <span className="mt-1 size-1.5 rounded-full bg-sky-500" />
              <span>{suggestion}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
