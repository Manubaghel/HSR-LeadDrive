import { ChartColumnIncreasing, CircleAlert, Clock3, Sparkles, UserRound } from "lucide-react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { PageHero, PageTransition, SectionCard } from "@/components/common"
import { EmptyState } from "@/components/ui/empty-state"
import { analyticsKpis, aiInsights, leadSourceColors, leadSourceData, leadsOverTimeData, recentAnalyticsActivities, salespersonPerformanceData } from "@/features/analytics"

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

export function AnalyticsPage() {
  return (
    <PageTransition>
      <PageHero
        icon={ChartColumnIncreasing}
        eyebrow="Analytics"
        title="Revenue Intelligence Dashboard"
        description="Track lead velocity, team output, and AI-driven opportunities."
        badgeText="Updated 5 min ago"
      />

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {analyticsKpis.map((kpi) => (
          <SectionCard key={kpi.label} title={kpi.label} contentClassName="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
              <kpi.icon className="size-3.5" />
              KPI
            </div>
            <p className="text-3xl leading-none font-semibold tracking-tight text-slate-900">
              {kpi.value}
            </p>
            <span
              className={
                kpi.trend === "up"
                  ? "inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-800"
                  : "inline-flex rounded-full border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-medium text-amber-800"
              }
            >
              {kpi.delta}
            </span>
          </SectionCard>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <SectionCard title="Leads Over Time" badgeText="Last 6 months" contentClassName="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={leadsOverTimeData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="#cbd5e1" strokeDasharray="3 3" opacity={0.4} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="leads"
                stroke="#0284c7"
                strokeWidth={2.5}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="qualified"
                stroke="#4f46e5"
                strokeWidth={2.5}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Lead Source Mix" badgeText="Distribution" contentClassName="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={leadSourceData}
                dataKey="value"
                nameKey="name"
                innerRadius={56}
                outerRadius={90}
                paddingAngle={3}
              >
                {leadSourceData.map((entry, index) => (
                  <Cell key={entry.name} fill={leadSourceColors[index % leadSourceColors.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={24} />
            </PieChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.9fr]">
        <SectionCard title="Salesperson Performance" badgeText="Won vs Pipeline" contentClassName="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={salespersonPerformanceData}
              margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
            >
              <CartesianGrid stroke="#cbd5e1" strokeDasharray="3 3" opacity={0.4} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} />
              <Tooltip />
              <Legend />
              <Bar dataKey="won" fill="#16a34a" radius={[6, 6, 0, 0]} />
              <Bar dataKey="pipeline" fill="#0284c7" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>

        <SectionCard title="Recent Activities" badgeText="Live Feed" contentClassName="space-y-3">
          {recentAnalyticsActivities.length === 0 ? (
            <EmptyState
              icon={Clock3}
              title="No Recent Activity"
              description="Team activity will show up here as leads get updated."
              className="p-4"
            />
          ) : (
            recentAnalyticsActivities.map((activity) => (
              <div
                key={activity.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-sm"
              >
                <div className="mb-1 flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-slate-900">{activity.title}</p>
                  <span
                    className={
                      activity.tone === "positive"
                        ? "mt-1 size-2 rounded-full bg-emerald-500"
                        : activity.tone === "risk"
                          ? "mt-1 size-2 rounded-full bg-rose-500"
                          : "mt-1 size-2 rounded-full bg-slate-400"
                    }
                  />
                </div>
                <p className="text-xs text-slate-500">{activity.at}</p>
              </div>
            ))
          )}
        </SectionCard>
      </div>

      <SectionCard
        title="AI Insights"
        headerAction={
          <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2 py-1 text-xs text-white">
            <Sparkles className="size-3.5" />
            Priority Signals
          </span>
        }
        className="border-slate-200 bg-gradient-to-r from-slate-900 to-indigo-950 text-slate-100"
        titleClassName="text-slate-100"
        contentClassName="grid gap-3 md:grid-cols-2"
      >
        {aiInsights.map((insight) => (
          <div key={insight} className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur">
            <p className="inline-flex items-start gap-2 text-sm text-slate-100/95">
              <CircleAlert className="mt-0.5 size-4 shrink-0 text-sky-300" />
              <span>{insight}</span>
            </p>
          </div>
        ))}

        <div className="rounded-xl border border-sky-300/20 bg-sky-400/10 p-3">
          <p className="mb-1 text-xs uppercase tracking-wide text-sky-200">AI Suggested Goal</p>
          <p className="text-sm text-slate-100">
            Increase referral share from 24% to 30% could add
            <span className="mx-1 font-semibold text-white">{currencyFormatter.format(78000)}</span>
            in projected quarterly revenue.
          </p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-300">
            <UserRound className="size-3.5" />
            Recommended owner: Growth Ops + Sales Manager
          </p>
        </div>

      </SectionCard>
    </PageTransition>
  )
}
