"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { formatNumber } from "@/lib/utils";

interface EngagementTrendChartProps {
  topPosts: Array<{
    publishedAt: string;
    reach: number;
    viralScore: number;
    caption: string;
  }>;
}

export const EngagementTrendChart: React.FC<EngagementTrendChartProps> = ({ topPosts }) => {
  // Sort posts by date ascending for timeline graph
  const timelineData = [...(topPosts || [])]
    .sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime())
    .map((p) => ({
      date: new Date(p.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      reach: p.reach,
      viralScore: p.viralScore,
      caption: p.caption.slice(0, 30) + "...",
    }));

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle>
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            90-Day Engagement & Viral Trend
          </CardTitle>
          <CardDescription>
            Historical reach timeline showing outlier viral breakout spikes.
          </CardDescription>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-indigo-500" />
            <span className="text-slate-300">Reach</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-purple-400" />
            <span className="text-slate-300">Viral Score</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorViral" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A855F7" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#A855F7" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
              <XAxis dataKey="date" stroke="#6B7280" fontSize={11} tickLine={false} />
              <YAxis yAxisId="left" stroke="#6B7280" fontSize={11} tickFormatter={formatNumber} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" domain={[0, 100]} stroke="#A855F7" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#111827",
                  borderColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  color: "#fff",
                }}
                formatter={(value: any, name: any) => [
                  name === "reach" ? formatNumber(value) : `${value} / 100`,
                  name === "reach" ? "Organic Reach" : "Viral Score",
                ]}
              />
              <ReferenceLine yAxisId="right" y={80} stroke="#10B981" strokeDasharray="3 3" label={{ value: "Viral Threshold (80+)", fill: "#10B981", fontSize: 10 }} />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="reach"
                stroke="#6366F1"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorReach)"
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="viralScore"
                stroke="#A855F7"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorViral)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
