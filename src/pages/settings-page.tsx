import { SlidersHorizontal } from "lucide-react"

import { PageTransition } from "@/components/common"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EmptyState } from "@/components/ui/empty-state"

export function SettingsPage() {
  return (
    <PageTransition>
      <Card className="bg-background/85 shadow-sm">
        <CardHeader>
          <CardTitle>Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            icon={SlidersHorizontal}
            title="Settings Workspace Coming Soon"
            description="This section will host role management, integrations, and pipeline customization."
          />
        </CardContent>
      </Card>
    </PageTransition>
  )
}
