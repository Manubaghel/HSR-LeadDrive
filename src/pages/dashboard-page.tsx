import {
  AlarmClockCheck,
  CalendarClock,
  CircleAlert,
  CircleCheckBig,
  Flame,
  Goal,
  LayoutDashboard,
  ShieldAlert,
  TrendingUp,
} from "lucide-react"

import { PageHero, PageTransition, SectionCard } from "@/components/common"
import {
  FunnelCard,
  KpiCard,
  PipelineChart,
  RecentLeadsTable,
  WorkflowWidgetCard,
  type WorkflowWidgetItem,
} from "@/components/dashboard"
import { Badge } from "@/components/ui/badge"
import { EmptyState } from "@/components/ui/empty-state"
import {
  conversionInsights,
  dealershipActivities,
  funnelSteps,
  hotLeads,
  kpiMetrics,
  overdueAlerts,
  pipelineSeries,
  recentLeads,
  scheduledTestDrives,
  upcomingFollowUps,
} from "@/features/dashboard"

const kpiIcons = [Goal, Flame, CircleCheckBig, ShieldAlert] as const
const mainDashboardSectionGridClassName = "grid grid-cols-12 gap-6 items-start min-w-0"

const aiNudges: string[] = [
  "Demo drives scheduled within 2 hours of first contact are converting to deposits 1.4x faster this week.",
  "Trade-in leads with same-day appraisal are reaching retail offer stage at higher velocity.",
  "Finance-ready SUV inquiries older than 24h in proposal stage are at highest drop risk. Prioritize desk-manager callbacks.",
]

function mapFollowUpsToWidgetItems(): WorkflowWidgetItem[] {
  return upcomingFollowUps.map((item) => ({
    id: item.id,
    title: item.leadName,
    subtitle: `${item.vehicle} | ${item.customerState}`,
    detail: `${item.dueAt} | ${item.channel} | ${item.purpose}`,
    tone: item.channel === "Call" ? "warning" : "neutral",
    status: `${item.sla} | ${item.owner}`,
  }))
}

function mapTestDrivesToWidgetItems(): WorkflowWidgetItem[] {
  return scheduledTestDrives.map((item) => ({
    id: item.id,
    title: item.leadName,
    subtitle: item.vehicle,
    detail: `${item.slot} | ${item.route} | ${item.advisor}`,
    tone: item.status === "Confirmed" ? "positive" : "warning",
    status: item.status,
  }))
}

function mapHotLeadsToWidgetItems(): WorkflowWidgetItem[] {
  return hotLeads.map((item) => ({
    id: item.id,
    title: item.leadName,
    subtitle: `${item.vehicle} | ${item.tags.join(" | ")}`,
    detail: `Owner: ${item.owner}`,
    tone: "positive",
    status: `Score ${item.score}`,
  }))
}

function mapOverdueAlertsToWidgetItems(): WorkflowWidgetItem[] {
  return overdueAlerts.map((item) => ({
    id: item.id,
    title: item.leadName,
    subtitle: `${item.vehicle} | ${item.reason}`,
    detail: `Overdue by ${item.overdueBy} | ${item.owner}`,
    tone: "critical",
    status: "Action Needed",
  }))
}

export function DashboardPage() {
  const followUpItems = mapFollowUpsToWidgetItems()
  const testDriveItems = mapTestDrivesToWidgetItems()
  const hotLeadItems = mapHotLeadsToWidgetItems()
  const overdueItems = mapOverdueAlertsToWidgetItems()

  return (
    <PageTransition className="space-y-6">
      <div className="mx-auto w-full min-w-0 max-w-[1360px] space-y-6 overflow-hidden 2xl:max-w-[1520px]">
        <PageHero
          icon={LayoutDashboard}
          eyebrow="Dealership Command Center"
          title="Premium Lead Operations Dashboard"
          description="Track showroom leads, test drives, finance intent, and deal progress in one operational workspace."
          badgeText="Live Snapshot"
          className="p-3.5 md:p-4"
          actions={
            <Badge
              variant="outline"
              className="border-sky-200 bg-sky-50 font-medium text-sky-700"
              title="Operational CRM mode"
            >
              CRM Ops View
            </Badge>
          }
        />

        <div className="grid min-w-0 auto-rows-min gap-6 items-start overflow-hidden md:grid-cols-2 xl:grid-cols-4">
          {kpiMetrics.map((metric, index) => (
            <KpiCard
              key={metric.label}
              index={index}
              icon={kpiIcons[index]}
              label={metric.label}
              value={metric.value}
              delta={metric.delta}
              trend={metric.trend}
              highlight={index < 2}
              tooltip="Dealership KPI"
            />
          ))}
        </div>

        <div className="grid min-w-0 auto-rows-min gap-6 items-start overflow-hidden md:grid-cols-2 2xl:grid-cols-4">
          <WorkflowWidgetCard
            title="Upcoming Follow-ups"
            subtitle="BDC and advisor touchpoints with SLA context"
            icon={AlarmClockCheck}
            items={followUpItems}
            badgeText={`${followUpItems.length} due`}
          />
          <WorkflowWidgetCard
            title="Today's Test Drives"
            subtitle="Demo routes, slot timing, and advisor ownership"
            icon={CalendarClock}
            items={testDriveItems}
            badgeText={`${testDriveItems.length} planned`}
          />
          <WorkflowWidgetCard
            title="Hot Leads"
            subtitle="High-intent vehicle inquiries"
            icon={Flame}
            items={hotLeadItems}
            badgeText="Priority"
          />
          <WorkflowWidgetCard
            title="Overdue Alerts"
            subtitle="Leads breaching response or recovery workflows"
            icon={ShieldAlert}
            items={overdueItems}
            badgeText={`${overdueItems.length} alerts`}
          />
        </div>

        <div className={mainDashboardSectionGridClassName}>
          <div className="col-span-12 min-w-0 self-start overflow-hidden xl:col-span-8">
            <PipelineChart data={pipelineSeries} />
          </div>
          <div className="col-span-12 min-w-0 self-start overflow-hidden xl:col-span-4">
            <FunnelCard steps={funnelSteps} />
          </div>
        </div>

        <div className={mainDashboardSectionGridClassName}>
          <div className="col-span-12 min-w-0 self-start overflow-hidden xl:col-span-8">
            {recentLeads.length === 0 ? (
              <EmptyState
                icon={Goal}
                title="No Recent Leads"
                description="New vehicle inquiries will appear here once the sales team starts capturing activity."
              />
            ) : (
              <RecentLeadsTable leads={recentLeads} />
            )}
          </div>

          <div className="col-span-12 grid min-w-0 content-start items-start gap-4 xl:col-span-4 xl:self-start">
            <SectionCard
              title="Recent Dealership Activities"
              badgeText="Team Feed"
              className="h-fit w-full"
              contentClassName="space-y-2.5"
            >
              {dealershipActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{activity.title}</p>
                      <p className="text-xs text-slate-600">{activity.detail}</p>
                    </div>
                    <span
                      className={
                        activity.tone === "positive"
                          ? "mt-1 size-2 rounded-full bg-emerald-500"
                          : activity.tone === "warning"
                            ? "mt-1 size-2 rounded-full bg-amber-500"
                            : activity.tone === "critical"
                              ? "mt-1 size-2 rounded-full bg-rose-500"
                              : "mt-1 size-2 rounded-full bg-slate-400"
                      }
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    {activity.time} | {activity.salesperson}
                  </p>
                </div>
              ))}
            </SectionCard>

            <SectionCard
              title="Sales Conversion Insights"
              className="h-fit w-full"
              headerAction={
                <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-700">
                  <TrendingUp className="size-3.5" />
                  Trend
                </Badge>
              }
              contentClassName="space-y-2.5"
            >
              {conversionInsights.map((insight) => (
                <div key={insight.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-xs text-slate-600">{insight.label}</p>
                  <div className="mt-1 flex items-end justify-between">
                    <p className="text-xl font-semibold text-slate-900">{insight.value}</p>
                    <Badge variant="outline" className="border-sky-200 bg-sky-50 text-sky-700">
                      {insight.delta}
                    </Badge>
                  </div>
                </div>
              ))}
            </SectionCard>

            <SectionCard
              title="AI Focus"
              headerAction={
                <Badge className="bg-white/10 text-white hover:bg-white/10">Signals</Badge>
              }
              className="h-fit w-full border-slate-200 bg-gradient-to-r from-slate-900 to-indigo-950 text-slate-100"
              titleClassName="text-slate-100"
              contentClassName="space-y-2.5"
            >
              {aiNudges.map((item) => (
                <div key={item} className="rounded-lg border border-white/15 bg-white/5 p-3">
                  <p className="inline-flex items-start gap-2 text-sm text-slate-100/95">
                    <CircleAlert className="mt-0.5 size-4 shrink-0 text-sky-300" />
                    <span>{item}</span>
                  </p>
                </div>
              ))}
            </SectionCard>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
