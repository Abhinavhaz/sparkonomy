"use client"

import { Bar, XAxis, YAxis, ResponsiveContainer, ComposedChart, Tooltip, Cell } from "recharts"
import { TrendingUp, DollarSign } from "lucide-react"

const data = [
  { month: "Jan", income: 3000, growth: 20, target: 3200 },
  { month: "Feb", income: 3500, growth: 35, target: 3400 },
  { month: "Mar", income: 4200, growth: 60, target: 3600 },
  { month: "Apr", income: 3800, growth: 45, target: 3800 },
  { month: "May", income: 4500, growth: 80, target: 4000 },
  { month: "Jun", income: 4000, growth: 55, target: 4200 },
]

const chartColors = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-medium">
        <p className="text-sm font-medium text-foreground mb-2">{`${label} 2024`}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-xs">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-muted-foreground">{entry.dataKey}:</span>
            <span className="font-medium text-foreground">
              {entry.dataKey === 'income' ? `$${entry.value.toLocaleString()}` : `${entry.value}%`}
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export function IncomeChart() {
  const totalIncome = data.reduce((sum, d) => sum + d.income, 0)
  const avgGrowth = data.reduce((sum, d) => sum + d.growth, 0) / data.length

  return (
    <div className="space-y-6">
      {/* Chart Header with Stats */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h4 className="text-lg font-semibold text-foreground">Monthly Performance</h4>
          <p className="text-sm text-muted-foreground">Income trends over the last 6 months</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <DollarSign className="w-3 h-3" />
              <span>Total</span>
            </div>
            <p className="text-sm font-semibold text-foreground">${totalIncome.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3" />
              <span>Avg Growth</span>
            </div>
            <p className="text-sm font-semibold text-success">{avgGrowth.toFixed(1)}%</p>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="h-80 w-full bg-gradient-to-br from-card to-muted/30 rounded-xl p-6 border border-border/50">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            className="drop-shadow-sm"
          >
            <defs>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--chart-1))" stopOpacity={0.8}/>
                <stop offset="100%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3}/>
              </linearGradient>
            </defs>

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))", fontWeight: 500 ,  className: "dark:fill-gray-400"}}
              dy={10}
            />
            <YAxis
              yAxisId="left"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))",  className: "dark:fill-gray-400" }}
              tickFormatter={(value) => `$${value / 1000}k`}
              width={50}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
              tickFormatter={(value) => `${value}%`}
              width={40}
            />

            <Tooltip content={<CustomTooltip />} />

            <Bar
              yAxisId="left"
              dataKey="income"
              fill="blue"
              radius={[6, 6, 0, 0]}
              barSize={22}
              className="drop-shadow-sm"
            >
              {data.map((_, index) => (
                 <Cell key={`cell-${index}`} fill="navy" />
              ))}
            </Bar>
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Enhanced Legend */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-chart-1 rounded-sm shadow-sm"></div>
            <span className="text-sm font-medium text-muted-foreground">Monthly Income</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-chart-3 rounded-sm shadow-sm"></div>
            <span className="text-sm font-medium text-muted-foreground">Growth Rate</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div className="w-2 h-2 bg-success rounded-full animate-bounce-subtle shadow-sm"></div>
          <span className="font-medium">Live Data</span>
        </div>
      </div>
    </div>
  )
}
