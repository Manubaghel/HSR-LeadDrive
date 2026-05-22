import { FileBarChart2 } from "lucide-react"

import { PageTransition } from "@/components/common"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EmptyState } from "@/components/ui/empty-state"

export function ReportsPage() {
  return (
    <PageTransition>
      <Card className="bg-background/85 shadow-sm">
        <CardHeader>
          <CardTitle>Reports Center</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            icon={FileBarChart2}
            title="Reports Workspace Coming Soon"
            description="This area is reserved for cohort analysis, conversion exports, and executive snapshots."
          />
        </CardContent>
      </Card>
    </PageTransition>
  )
}
