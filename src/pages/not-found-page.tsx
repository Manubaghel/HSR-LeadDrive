import { Link } from "react-router-dom"
import { Compass } from "lucide-react"

import { PageTransition } from "@/components/common"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EmptyState } from "@/components/ui/empty-state"

export function NotFoundPage() {
  return (
    <PageTransition className="mx-auto max-w-2xl">
      <Card className="mx-auto max-w-2xl bg-background/95 shadow-sm">
        <CardHeader>
          <CardTitle>Route Not Found</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            icon={Compass}
            title="This Route Doesn’t Exist"
            description="The page you requested isn’t in the current HSR LeadDrive route map."
            action={<Button render={<Link to="/" />}>Back To Dashboard</Button>}
          />
        </CardContent>
      </Card>
    </PageTransition>
  )
}
