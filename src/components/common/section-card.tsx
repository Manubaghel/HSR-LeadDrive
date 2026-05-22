import type { ReactNode } from "react"
import { motion } from "framer-motion"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export interface SectionCardProps {
  title: string
  badgeText?: string
  headerAction?: ReactNode
  children: ReactNode
  className?: string
  titleClassName?: string
  headerClassName?: string
  contentClassName?: string
}

export function SectionCard({
  title,
  badgeText,
  headerAction,
  children,
  className,
  titleClassName,
  headerClassName,
  contentClassName,
}: SectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="min-w-0 h-fit self-start overflow-hidden"
    >
      <Card className={cn("min-w-0 overflow-hidden border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md", className)}>
        <CardHeader className={cn("min-w-0 flex-row items-center justify-between gap-2 pb-2", headerClassName)}>
          <CardTitle className={cn("min-w-0 truncate", titleClassName)}>{title}</CardTitle>
          {headerAction ? (
            <div className="shrink-0">{headerAction}</div>
          ) : badgeText ? (
            <Badge variant="outline" className="shrink-0">
              {badgeText}
            </Badge>
          ) : null}
        </CardHeader>
        <CardContent className={cn("min-w-0", contentClassName)}>{children}</CardContent>
      </Card>
    </motion.div>
  )
}
