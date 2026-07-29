"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Sliders } from "lucide-react";

interface FeatureImportanceChartProps {
  featureImportance: Array<{
    feature: string;
    importance: number;
    impact: string;
  }>;
}

const IMPACT_COLORS: Record<string, string> = {
  High: "#A855F7",
  Medium: "#6366F1",
  Low: "#06B6D4",
};

export const FeatureImportanceChart: React.FC<FeatureImportanceChartProps> = ({
  featureImportance,
}) => {
  const data = featureImportance || [];

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>
          <Sliders className="w-5 h-5 text-indigo-400" />
          Feature Importance Ranking (Random Forest)
        </CardTitle>
        <CardDescription>
          ML algorithmic weights indicating factors with highest impact on viral reach.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 5, right: 20, left: 40, bottom: 5 }}
            >
              <XAxis type="number" domain={[0, 50]} unit="%" stroke="#6B7280" fontSize={11} />
              <YAxis dataKey="feature" type="category" stroke="#9CA3AF" fontSize={11} width={120} tickLine={false} />
              <Tooltip
                formatter={(value: any) => [`${value}% Weight`, "Impact Weight"]}
                contentStyle={{
                  backgroundColor: "#111827",
                  borderColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  color: "#fff",
                }}
              />
              <Bar dataKey="importance" radius={[0, 8, 8, 0]} barSize={18}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={IMPACT_COLORS[entry.impact] || "#6366F1"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
