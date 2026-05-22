import { useMemo, useState } from "react"
import type { DragEvent } from "react"
import { CircleCheckBig, GitBranch, SearchX, Target, Trophy } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { PageHero, PageTransition } from "@/components/common"
import {
  LeadKanbanCard,
  PipelineColumn,
  leadStatusToStage,
  pipelineStageLabels,
  pipelineStages,
  type PipelineLead,
  type PipelineStage,
} from "@/components/pipeline"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"
import { mockLeads } from "@/features/leads"

const stageAccentColors: Record<PipelineStage, string> = {
  New: "bg-sky-500",
  Contacted: "bg-indigo-500",
  Interested: "bg-fuchsia-500",
  Negotiation: "bg-amber-500",
  "Test Drive": "bg-violet-500",
  Won: "bg-emerald-500",
  Lost: "bg-rose-500",
}

const initialPipelineLeads: PipelineLead[] = mockLeads.map((lead) => ({
  id: lead.id,
  name: lead.name,
  phone: lead.phone,
  interestedCar: lead.interestedCar,
  source: lead.source,
  assignedSalesperson: lead.assignedSalesperson,
  lastContacted: lead.lastContacted,
  priority: lead.priority,
  stage: leadStatusToStage[lead.status],
}))

function resolveDraggedLeadId(event: DragEvent<HTMLElement>, fallbackId: string | null) {
  return fallbackId ?? event.dataTransfer.getData("text/plain") ?? null
}

export function PipelinePage() {
  const [leads, setLeads] = useState<PipelineLead[]>(initialPipelineLeads)
  const [draggingLeadId, setDraggingLeadId] = useState<string | null>(null)
  const [activeDropStage, setActiveDropStage] = useState<PipelineStage | null>(null)

  const leadsByStage = useMemo(() => {
    const grouped = Object.fromEntries(
      pipelineStages.map((stage) => [stage, [] as PipelineLead[]])
    ) as Record<PipelineStage, PipelineLead[]>

    for (const lead of leads) {
      grouped[lead.stage].push(lead)
    }

    return grouped
  }, [leads])

  const wonLeads = leadsByStage.Won.length
  const activeLeadsCount = leads.length - wonLeads - leadsByStage.Lost.length

  function moveLeadToStageEnd(leadId: string, stage: PipelineStage) {
    setLeads((currentLeads) => {
      const draggedLead = currentLeads.find((lead) => lead.id === leadId)
      if (!draggedLead) {
        return currentLeads
      }

      const remainingLeads = currentLeads.filter((lead) => lead.id !== leadId)
      return [...remainingLeads, { ...draggedLead, stage }]
    })
  }

  function moveLeadBeforeTarget(leadId: string, targetLeadId: string) {
    if (leadId === targetLeadId) {
      return
    }

    setLeads((currentLeads) => {
      const draggedLead = currentLeads.find((lead) => lead.id === leadId)
      const targetLead = currentLeads.find((lead) => lead.id === targetLeadId)
      if (!draggedLead || !targetLead) {
        return currentLeads
      }

      const withoutDragged = currentLeads.filter((lead) => lead.id !== leadId)
      const targetIndex = withoutDragged.findIndex((lead) => lead.id === targetLeadId)
      if (targetIndex < 0) {
        return currentLeads
      }

      const reordered = [...withoutDragged]
      reordered.splice(targetIndex, 0, { ...draggedLead, stage: targetLead.stage })
      return reordered
    })
  }

  function clearDragState() {
    setDraggingLeadId(null)
    setActiveDropStage(null)
  }

  function handleColumnDragOver(event: DragEvent<HTMLElement>, stage: PipelineStage) {
    event.preventDefault()
    event.dataTransfer.dropEffect = "move"
    if (activeDropStage !== stage) {
      setActiveDropStage(stage)
    }
  }

  function handleColumnDrop(event: DragEvent<HTMLElement>, stage: PipelineStage) {
    event.preventDefault()
    const droppedLeadId = resolveDraggedLeadId(event, draggingLeadId)
    if (!droppedLeadId) {
      clearDragState()
      return
    }

    moveLeadToStageEnd(droppedLeadId, stage)
    clearDragState()
  }

  function handleCardDrop(targetLeadId: string, event: DragEvent<HTMLElement>) {
    event.preventDefault()
    event.stopPropagation()
    const droppedLeadId = resolveDraggedLeadId(event, draggingLeadId)
    if (!droppedLeadId) {
      clearDragState()
      return
    }

    moveLeadBeforeTarget(droppedLeadId, targetLeadId)
    clearDragState()
  }

  return (
    <PageTransition>
      <PageHero
        icon={GitBranch}
        eyebrow="Lead Pipeline"
        title="Retail Pipeline Board"
        description="Move opportunities from inquiry to booking with clear ownership and stage discipline."
        actions={
          <div className="grid grid-cols-3 gap-2 text-center">
            <StatPill icon={Target} label="Active" value={activeLeadsCount} />
            <StatPill icon={Trophy} label="Booked" value={wonLeads} />
            <StatPill icon={CircleCheckBig} label="Total" value={leads.length} />
          </div>
        }
      />

      <div className="overflow-x-auto pb-2">
        {leads.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No Opportunities In Pipeline"
            description="Once opportunities are loaded, drag them across CRM stages from inquiry to booked/sold."
            action={
              <Button onClick={() => setLeads(initialPipelineLeads)} variant="outline">
                Reload Sample Leads
              </Button>
            }
          />
        ) : (
          <motion.div layout className="grid min-w-max grid-flow-col gap-3">
            {pipelineStages.map((stage) => {
              const stageLeads = leadsByStage[stage]

              return (
                <PipelineColumn
                  key={stage}
                  title={stage}
                  displayTitle={pipelineStageLabels[stage]}
                  count={stageLeads.length}
                  accentClassName={stageAccentColors[stage]}
                  isDropTarget={activeDropStage === stage}
                  onDragEnter={setActiveDropStage}
                  onDragOver={handleColumnDragOver}
                  onDrop={handleColumnDrop}
                >
                  <AnimatePresence initial={false}>
                    {stageLeads.map((lead) => (
                      <LeadKanbanCard
                        key={lead.id}
                        lead={lead}
                        isDragging={draggingLeadId === lead.id}
                        onDragStart={setDraggingLeadId}
                        onDragEnd={clearDragState}
                        onDropOnCard={handleCardDrop}
                        onDragOverCard={(event) => {
                          event.preventDefault()
                          setActiveDropStage(stage)
                        }}
                      />
                    ))}
                  </AnimatePresence>
                </PipelineColumn>
              )
            })}
          </motion.div>
        )}
      </div>
    </PageTransition>
  )
}

type StatPillProps = {
  icon: typeof Trophy
  label: string
  value: number
}

function StatPill({ icon: Icon, label, value }: StatPillProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
      <p className="inline-flex items-center gap-1 text-xs text-slate-500">
        <Icon className="size-3.5" />
        {label}
      </p>
      <Badge className="mt-1 bg-slate-900 px-1.5 text-xs text-white hover:bg-slate-900">
        {value}
      </Badge>
    </div>
  )
}
