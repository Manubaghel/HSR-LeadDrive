import type { LucideIcon } from "lucide-react"
import { motion } from "framer-motion"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export interface WorkflowWidgetItem {
  id: string
  title: string
  subtitle: string
  detail: string
  status?: string
  tone?: "neutral" | "positive" | "warning" | "critical"
}

export interface WorkflowWidgetCardProps {
  title: string
  subtitle: string
  icon: LucideIcon
  items: WorkflowWidgetItem[]
  badgeText?: string
}

const toneClasses: Record<NonNullable<WorkflowWidgetItem["tone"]>, string> = {
  neutral: "bg-slate-400",
  positive: "bg-emerald-500",
  warning: "bg-amber-500",
  critical: "bg-rose-500",
}

export function WorkflowWidgetCard({
  title,
  subtitle,
  icon: Icon,
  items,
  badgeText,
}: WorkflowWidgetCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="min-w-0 h-fit self-start overflow-hidden"
    >
      <Card className="min-w-0 overflow-hidden border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
        <CardHeader className="pb-2">
          <div className="flex min-w-0 items-center justify-between gap-2">
            <CardTitle className="inline-flex min-w-0 items-center gap-2">
              <motion.span
                className="grid size-7 place-items-center rounded-md bg-slate-100 text-slate-700"
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 340, damping: 26 }}
              >
                <Icon className="size-3.5" />
              </motion.span>
              <span className="truncate">{title}</span>
            </CardTitle>
            {badgeText ? (
              <Badge variant="outline" className="shrink-0">
                {badgeText}
              </Badge>
            ) : null}
          </div>
          <p className="wrap-break-word text-xs leading-5 text-slate-500">{subtitle}</p>
        </CardHeader>

        <CardContent className="min-w-0 space-y-1.5">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -1, scale: 1.004 }}
              transition={{ duration: 0.2, delay: index * 0.05 }}
              className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-2.5 transition-all duration-200 hover:border-slate-300 hover:bg-white hover:shadow-sm"
            >
              <div className="flex min-w-0 items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="wrap-break-word text-sm leading-5 font-semibold text-slate-900">{item.title}</p>
                  <p className="wrap-break-word text-xs leading-5 text-slate-600">{item.subtitle}</p>
                </div>
                <span
                  className={cn(
                    "mt-1 size-2 shrink-0 rounded-full",
                    toneClasses[item.tone ?? "neutral"]
                  )}
                />
              </div>
              <div className="mt-1.5 flex min-w-0 items-start justify-between gap-2">
                <p className="min-w-0 grow wrap-break-word text-xs leading-5 text-slate-500">{item.detail}</p>
                {item.status ? (
                  <Badge
                    variant="outline"
                    className="max-w-38 shrink-0 truncate border-slate-200 bg-white text-slate-600"
                    title={item.status}
                  >
                    {item.status}
                  </Badge>
                ) : null}
              </div>
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  )
}
