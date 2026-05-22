import { motion } from "framer-motion"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { FunnelStep } from "@/types/crm"

type FunnelCardProps = {
  steps: FunnelStep[]
}

export function FunnelCard({ steps }: FunnelCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="min-w-0 h-fit self-start overflow-hidden"
    >
      <Card className="min-w-0 overflow-hidden bg-background/85 shadow-sm transition-shadow duration-300 hover:shadow-md">
        <CardHeader className="pb-2">
          <CardTitle>Conversion Funnel</CardTitle>
        </CardHeader>
        <CardContent className="min-w-0 space-y-2.5">
          {steps.map((step) => (
            <motion.div
              key={step.label}
              whileHover={{ scale: 1.004, y: -1 }}
              transition={{ duration: 0.2 }}
              className="rounded-lg border border-slate-200/70 bg-slate-50/70 p-2.5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{step.label}</span>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-600">
                    {step.ratio}%
                  </span>
                </div>
                <Progress value={step.ratio} />
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  )
}
