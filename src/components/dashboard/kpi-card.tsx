import { motion } from "framer-motion"
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { MetricTrend } from "@/types/crm"

export interface KpiCardProps {
  label: string
  value: string
  delta: string
  trend: MetricTrend
  icon: LucideIcon
  index: number
  highlight?: boolean
  className?: string
  tooltip?: string
}

export function KpiCard({
  label,
  value,
  delta,
  trend,
  icon: Icon,
  index,
  highlight = false,
  className,
  tooltip,
}: KpiCardProps) {
  const TrendIcon = trend === "up" ? ArrowUpRight : ArrowDownRight
  const trendClass =
    trend === "up"
      ? "bg-emerald-100 text-emerald-800"
      : "bg-amber-100 text-amber-900"

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, scale: 1.008 }}
      whileTap={{ scale: 0.998 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="min-w-0 h-fit self-start overflow-hidden"
    >
      <Card
        className={cn(
          "min-w-0 overflow-hidden bg-background/85 shadow-sm transition-shadow duration-300 hover:shadow-md",
          highlight && "bg-linear-to-br from-white to-sky-50/80 ring-1 ring-sky-100/70",
          className
        )}
        title={tooltip}
      >
        <CardHeader className="min-w-0 flex-row items-center justify-between gap-3 pb-1">
          <CardTitle
            className={cn("min-w-0 truncate text-sm text-muted-foreground", highlight && "text-slate-700")}
            title={label}
          >
            {label}
          </CardTitle>
          <motion.span
            className={cn(
              "grid size-8 shrink-0 place-items-center rounded-md bg-muted",
              highlight && "bg-sky-100 text-sky-700"
            )}
            whileHover={{ rotate: -3, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
          >
            <Icon className="size-4" />
          </motion.span>
        </CardHeader>
        <CardContent className="space-y-1.5">
          <p className={cn("text-3xl leading-none font-semibold tracking-tight", highlight && "text-4xl")}>
            {value}
          </p>
          <motion.div whileHover={{ x: 1 }} transition={{ duration: 0.18 }} className="min-w-0">
            <Badge className={cn(trendClass, "max-w-full")} variant="secondary">
              <TrendIcon className="size-3" />
              {delta}
            </Badge>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
