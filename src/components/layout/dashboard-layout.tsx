import {
  Bell,
  ChartColumnIncreasing,
  ChevronRight,
  FileBarChart2,
  GitBranch,
  LayoutDashboard,
  Search,
  SlidersHorizontal,
  Users,
} from "lucide-react"
import { motion } from "framer-motion"
import { NavLink, Outlet } from "react-router-dom"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Leads", to: "/leads", icon: Users },
  { label: "Pipeline", to: "/pipeline", icon: GitBranch },
  { label: "Analytics", to: "/analytics", icon: ChartColumnIncreasing },
  { label: "Reports", to: "/reports", icon: FileBarChart2 },
  { label: "Settings", to: "/settings", icon: SlidersHorizontal },
]

export function DashboardLayout() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-transparent text-foreground">
      <div className="mx-auto grid min-h-screen max-w-[1700px] grid-cols-1 px-2 lg:grid-cols-[272px_minmax(0,1fr)] lg:gap-2 lg:px-3 xl:grid-cols-[280px_minmax(0,1fr)] 2xl:grid-cols-[288px_minmax(0,1fr)]">
        <motion.aside
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="relative m-2 overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-5 text-slate-200 lg:my-4 lg:ml-4 lg:mr-2 lg:border"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(59,130,246,0.18),transparent_35%),radial-gradient(circle_at_95%_15%,rgba(99,102,241,0.16),transparent_38%)]" />
          <div className="mb-8 flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 text-sm font-bold text-white shadow-lg">
              L
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight text-white">
                HSR LeadDrive
              </p>
              <p className="text-xs text-slate-400">Sales Operations</p>
            </div>
          </div>

          <nav className="relative z-10 grid gap-1.5">
            {navItems.map((item) => (
              <motion.div
                key={item.to}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.995 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
              >
                <NavLink
                  to={item.to}
                  end
                  className={({ isActive }) =>
                    cn(
                      "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-300",
                      isActive
                        ? "bg-white/14 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2),0_10px_30px_rgba(15,23,42,0.32)]"
                        : "text-slate-300 hover:bg-white/8 hover:text-white"
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <motion.span
                        className={cn(
                          "absolute left-1 top-1/2 -translate-y-1/2 rounded-full",
                          isActive ? "h-6 w-0.5 bg-sky-300" : "h-0 w-0 bg-slate-300/70 group-hover:h-6 group-hover:w-0.5"
                        )}
                        transition={{ duration: 0.2 }}
                      />
                      <motion.span whileHover={{ scale: 1.08 }} transition={{ duration: 0.16 }}>
                        <item.icon className="size-4 shrink-0" />
                      </motion.span>
                      <span className="flex-1">{item.label}</span>
                      <motion.span
                        animate={{ opacity: isActive ? 0.8 : 0, x: isActive ? 0 : -2 }}
                        transition={{ duration: 0.2 }}
                        className="inline-flex"
                      >
                        <ChevronRight className="size-4" />
                      </motion.span>
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </nav>

          <motion.div
            whileHover={{ y: -1 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
          >
            <p className="text-xs text-slate-400">Quarter Goal</p>
            <p className="mt-1 text-lg font-semibold text-white">$2.4M Pipeline</p>
            <Badge className="mt-3 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/25">
              +14.8% growth
            </Badge>
          </motion.div>
        </motion.aside>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut", delay: 0.04 }}
          className="m-2 flex min-w-0 flex-col rounded-3xl border border-slate-200/80 bg-white/80 shadow-[0_18px_45px_rgba(15,23,42,0.08)] backdrop-blur-sm lg:my-4 lg:ml-2 lg:mr-4"
        >
          <header className="sticky top-0 z-20 rounded-t-3xl border-b border-slate-200/80 bg-white/85 px-4 py-3 backdrop-blur md:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative w-full max-w-md">
                <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search leads, accounts or notes..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none transition-all duration-300 focus:border-slate-300 focus:bg-white focus-visible:ring-2 focus-visible:ring-sky-200"
                />
              </div>

              <div className="flex items-center gap-2">
                <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.18 }}>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Notifications"
                    className="transition-shadow duration-300 hover:shadow-md"
                  >
                    <motion.span whileHover={{ rotate: -8 }} transition={{ duration: 0.18 }}>
                      <Bell />
                    </motion.span>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.16 }}>
                  <Avatar>
                    <AvatarFallback>PM</AvatarFallback>
                  </Avatar>
                </motion.div>
              </div>
            </div>
          </header>

          <main className="overflow-x-hidden bg-transparent p-4 md:p-6 lg:p-7">
            <Outlet />
          </main>
        </motion.div>
      </div>
    </div>
  )
}
