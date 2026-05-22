import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export interface PageHeroProps {
  icon: LucideIcon
  eyebrow: string
  title: string
  description: string
  badgeText?: string
  actions?: ReactNode
  className?: string
}

export function PageHero({
  icon: Icon,
  eyebrow,
  title,
  description,
  badgeText,
  actions,
  className,
}: PageHeroProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-gradient-to-r from-white via-sky-50 to-indigo-50 p-4 shadow-sm",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Icon className="size-4 text-indigo-600" />
            {eyebrow}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
          <p className="mt-1 text-sm text-slate-600">{description}</p>
        </div>

        <div className="flex items-center gap-2">
          {actions}
          {badgeText ? (
            <Badge className="bg-slate-900 text-white hover:bg-slate-900">{badgeText}</Badge>
          ) : null}
        </div>
      </div>
    </div>
  )
}
