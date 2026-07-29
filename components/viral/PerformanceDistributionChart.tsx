"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { PieChart as PieIcon } from "lucide-react";

interface PerformanceDistributionChartProps {
  clusterData: {
    clusters: Array<{
      clusterId: number;
      name: string;
      count: number;
      percentage: number;
      avgViralScore: number;
      avgReach: number;
      avgEngagementRate: number;
    }>;
  };
}

const CLUSTER_COLORS = ["#A855F7", "#6366F1", "#3B82F6", "#06B6D4"];

export const PerformanceDistributionChart: React.FC<PerformanceDistributionChartProps> = ({
  clusterData,
}) => {
  const clusters = clusterData?.clusters || [];

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>
          <PieIcon className="w-5 h-5 text-purple-400" />
          Performance Distribution (K-Means Clusters)
        </CardTitle>
        <CardDescription>
          Post breakdown grouped into performance tiers via Machine Learning.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={clusters}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={4}
                dataKey="count"
                nameKey="name"
              >
                {clusters.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={CLUSTER_COLORS[index % CLUSTER_COLORS.length]}
                    stroke="#111827"
                    strokeWidth={2}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: any, name: any, props: any) => [
                  `${value} Posts (${props.payload.percentage}%)`,
                  props.payload.name,
                ]}
                contentStyle={{
                  backgroundColor: "#111827",
                  borderColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  color: "#fff",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend Custom Cards */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-800">
          {clusters.map((c, i) => (
            <div key={c.clusterId} className="bg-slate-900/60 p-2 rounded-xl border border-slate-800/60 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: CLUSTER_COLORS[i % CLUSTER_COLORS.length] }}
                />
                <span className="text-[11px] font-semibold text-slate-300 truncate">{c.name}</span>
              </div>
              <span className="text-sm font-extrabold text-white">{c.percentage}%</span>
              <span className="text-[10px] block text-slate-400">{c.avgViralScore} Score</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
