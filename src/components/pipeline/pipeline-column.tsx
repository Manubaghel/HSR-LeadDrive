import type { DragEvent, ReactNode } from "react"
import { motion } from "framer-motion"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

import type { PipelineStage } from "./pipeline-types"

type PipelineColumnProps = {
  title: PipelineStage
  displayTitle?: string
  count: number
  accentClassName: string
  isDropTarget: boolean
  onDragEnter: (stage: PipelineStage) => void
  onDragOver: (event: DragEvent<HTMLElement>, stage: PipelineStage) => void
  onDrop: (event: DragEvent<HTMLElement>, stage: PipelineStage) => void
  children: ReactNode
}

export function PipelineColumn({
  title,
  displayTitle,
  count,
  accentClassName,
  isDropTarget,
  onDragEnter,
  onDragOver,
  onDrop,
  children,
}: PipelineColumnProps) {
  return (
    <motion.section
      layout
      className={cn(
        "flex min-h-[540px] min-w-[280px] flex-col rounded-2xl border border-slate-200/80 bg-white/85 shadow-sm backdrop-blur",
        isDropTarget && "border-sky-300 bg-sky-50/70 shadow-md"
      )}
      onDragEnter={() => onDragEnter(title)}
      onDragOver={(event) => onDragOver(event, title)}
      onDrop={(event) => onDrop(event, title)}
    >
      <div className="flex items-center justify-between border-b border-slate-200/80 px-3 py-3">
        <div className="inline-flex items-center gap-2">
          <span className={cn("size-2.5 rounded-full", accentClassName)} />
          <h2 className="text-sm font-semibold text-slate-900">{displayTitle ?? title}</h2>
        </div>
        <Badge variant="outline" className="bg-white text-slate-700">
          {count}
        </Badge>
      </div>

      <motion.div
        layout
        className={cn(
          "flex flex-1 flex-col gap-2.5 p-2.5",
          count === 0 && "justify-center rounded-b-2xl border border-dashed border-slate-200"
        )}
      >
        {count === 0 ? (
          <p className="px-3 text-center text-xs text-slate-500">Drop opportunity cards to update CRM stage</p>
        ) : (
          children
        )}
      </motion.div>
    </motion.section>
  )
}
