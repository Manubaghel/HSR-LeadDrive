/* eslint-disable react-refresh/only-export-components */
import { Suspense, lazy } from "react"
import type { ReactNode } from "react"
import { createBrowserRouter, Navigate } from "react-router-dom"

import { DashboardLayout } from "@/components/layout/dashboard-layout"

const DashboardPage = lazy(async () => ({
  default: (await import("@/pages/dashboard-page")).DashboardPage,
}))
const LeadsPage = lazy(async () => ({
  default: (await import("@/pages/leads-page")).LeadsPage,
}))
const LeadDetailPage = lazy(async () => ({
  default: (await import("@/pages/lead-detail-page")).LeadDetailPage,
}))
const PipelinePage = lazy(async () => ({
  default: (await import("@/pages/pipeline-page")).PipelinePage,
}))
const AnalyticsPage = lazy(async () => ({
  default: (await import("@/pages/analytics-page")).AnalyticsPage,
}))
const ReportsPage = lazy(async () => ({
  default: (await import("@/pages/reports-page")).ReportsPage,
}))
const SettingsPage = lazy(async () => ({
  default: (await import("@/pages/settings-page")).SettingsPage,
}))
const NotFoundPage = lazy(async () => ({
  default: (await import("@/pages/not-found-page")).NotFoundPage,
}))

function RouteFallback() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
      Loading workspace...
    </div>
  )
}

function withSuspense(node: ReactNode) {
  return <Suspense fallback={<RouteFallback />}>{node}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: withSuspense(<DashboardPage />),
      },
      {
        path: "leads",
        element: withSuspense(<LeadsPage />),
      },
      {
        path: "lead/:id",
        element: withSuspense(<LeadDetailPage />),
      },
      {
        path: "pipeline",
        element: withSuspense(<PipelinePage />),
      },
      {
        path: "analytics",
        element: withSuspense(<AnalyticsPage />),
      },
      {
        path: "reports",
        element: withSuspense(<ReportsPage />),
      },
      {
        path: "settings",
        element: withSuspense(<SettingsPage />),
      },
    ],
  },
  {
    path: "*",
    element: withSuspense(<NotFoundPage />),
  },
])
