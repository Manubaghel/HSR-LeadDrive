import type { DragEvent } from "react"
import { Clock3, UserRound } from "lucide-react"
import { motion } from "framer-motion"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

import type { PipelineLead } from "./pipeline-types"

type LeadKanbanCardProps = {
  lead: PipelineLead
  isDragging: boolean
  onDragStart: (leadId: string) => void
  onDragEnd: () => void
  onDropOnCard: (targetLeadId: string, event: DragEvent<HTMLElement>) => void
  onDragOverCard: (event: DragEvent<HTMLElement>) => void
}

const priorityDotStyles: Record<PipelineLead["priority"], string> = {
  High: "bg-rose-500",
  Medium: "bg-amber-500",
  Low: "bg-emerald-500",
}

export function LeadKanbanCard({
  lead,
  isDragging,
  onDragStart,
  onDragEnd,
  onDropOnCard,
  onDragOverCard,
}: LeadKanbanCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      draggable
      onDragStartCapture={(event) => {
        event.dataTransfer.setData("text/plain", lead.id)
        event.dataTransfer.effectAllowed = "move"
        onDragStart(lead.id)
      }}
      onDragEndCapture={onDragEnd}
      onDrop={(event) => onDropOnCard(lead.id, event)}
      onDragOver={onDragOverCard}
      className={cn(
        "cursor-grab rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition-[box-shadow,transform,opacity] duration-200 active:cursor-grabbing",
        "hover:-translate-y-0.5 hover:shadow-md",
        isDragging && "scale-[0.98] opacity-40"
      )}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <div>
          <p className="font-medium text-slate-900">{lead.name}</p>
          <p className="text-xs text-slate-500">{lead.id}</p>
        </div>
        <Badge variant="outline" className="bg-slate-50">
          {lead.source}
        </Badge>
      </div>

      <p className="rounded-lg bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700">
        {lead.interestedCar}
      </p>

      <div className="mt-3 space-y-1.5 text-xs text-slate-600">
        <p className="inline-flex items-center gap-1.5">
          <UserRound className="size-3.5 text-slate-500" />
          Advisor: {lead.assignedSalesperson}
        </p>
        <p className="inline-flex items-center gap-1.5">
          <Clock3 className="size-3.5 text-slate-500" />
          Last activity: {lead.lastContacted}
        </p>
      </div>

      <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1">
        <span className={cn("size-2.5 rounded-full", priorityDotStyles[lead.priority])} />
        <span className="text-xs font-semibold text-slate-700">{lead.priority} Priority</span>
      </div>
    </motion.article>
  )
}
