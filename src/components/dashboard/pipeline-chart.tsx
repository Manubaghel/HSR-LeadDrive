import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { motion } from "framer-motion"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { PipelinePoint } from "@/types/crm"

type PipelineChartProps = {
  data: PipelinePoint[]
}

export function PipelineChart({ data }: PipelineChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="min-w-0 h-fit self-start overflow-hidden"
    >
      <Card className="min-w-0 overflow-hidden bg-background/85 shadow-sm transition-shadow duration-300 hover:shadow-md">
        <CardHeader className="pb-2">
          <CardTitle>Pipeline Momentum</CardTitle>
        </CardHeader>
        <CardContent className="h-72 min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="qualifiedFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0.04} />
                </linearGradient>
                <linearGradient id="proposalFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.03} />
                </linearGradient>
                <linearGradient id="wonFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16a34a" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.28} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} stroke="#64748b" />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} stroke="#64748b" />
              <Tooltip
                cursor={{ stroke: "#94a3b8", strokeDasharray: "4 4" }}
                labelStyle={{ color: "#334155", fontWeight: 600 }}
                itemStyle={{ color: "#334155", fontSize: 12 }}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #cbd5e1",
                  background: "#ffffff",
                  boxShadow: "0 12px 32px rgba(15,23,42,0.12)",
                  padding: "8px 10px",
                }}
              />
              <Legend
                verticalAlign="top"
                align="right"
                iconType="circle"
                wrapperStyle={{ fontSize: 12, color: "#475569", paddingBottom: 10 }}
              />
              <Area
                type="monotone"
                dataKey="qualified"
                stroke="#1d4ed8"
                fill="url(#qualifiedFill)"
                strokeWidth={2.2}
                name="Qualified"
              />
              <Area
                type="monotone"
                dataKey="proposal"
                stroke="#d97706"
                fill="url(#proposalFill)"
                strokeWidth={2.2}
                name="Proposal"
              />
              <Area
                type="monotone"
                dataKey="won"
                stroke="#15803d"
                fill="url(#wonFill)"
                strokeWidth={2.2}
                name="Won"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  )
}
