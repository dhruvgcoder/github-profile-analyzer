"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { GitHubRepo } from "@/types/repo";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = [
  "#3b82f6",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#6366f1",
  "#84cc16",
  "#06b6d4",
  "#d946ef",
  "#eab308",
  "#a855f7",
  "#64748b",
  "#0ea5e9",
  "#10b981",
  "#f43f5e",
];

interface LanguageChartProps {
  repos: GitHubRepo[];
}

export function LanguageChart({ repos }: LanguageChartProps) {
  const data = useMemo(() => {
    const counts: Record<string, number> = {};
    let total = 0;

    repos.forEach((repo) => {
      const lang = repo.language || "Other";
      counts[lang] = (counts[lang] || 0) + 1;
      total++;
    });

    return Object.entries(counts)
      .map(([language, count]) => ({
        name: language,
        value: count,
        percentage: total > 0 ? Math.round((count / total) * 100) : 0,
      }))
      .sort((a, b) => b.value - a.value);
  }, [repos]);

  if (!data.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-xl border bg-card p-5 @container"
    >
      <h3 className="font-semibold mb-4">Languages</h3>

      <div className="flex flex-col @[28rem]:flex-row items-center gap-6">
        <div className="w-48 h-48 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="rounded-lg border bg-background px-3 py-2 text-xs shadow-sm">
                        <p className="font-medium">{d.name}</p>
                        <p className="text-muted-foreground">
                          {d.value} repos ({d.percentage}%)
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 w-full space-y-2">
          {data.slice(0, 8).map((item, index) => (
            <div key={item.name} className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <span className="text-sm flex-1 truncate">{item.name}</span>
              <span className="text-sm text-muted-foreground shrink-0">
                {item.percentage}%
              </span>
            </div>
          ))}
          {data.length > 8 && (
            <p className="text-xs text-muted-foreground pt-1">
              +{data.length - 8} more
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
