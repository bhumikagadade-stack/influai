"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from "recharts";
import { Grid, Sparkles } from "lucide-react";
import { formatNumber } from "@/lib/utils";

interface ClusterVisualizationChartProps {
  clusterData: {
    scatterPoints: Array<{
      id: string;
      hourOfDay: number;
      reach: number;
      viralScore: number;
      clusterName: string;
      postType: string;
    }>;
  };
}

export const ClusterVisualizationChart: React.FC<ClusterVisualizationChartProps> = ({ clusterData }) => {
  const points = clusterData?.scatterPoints || [];

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>
          <Grid className="w-5 h-5 text-emerald-400" />
          Cluster Visualization (Post Scatter)
        </CardTitle>
        <CardDescription>
          Multi-dimensional mapping of Posting Hour vs Organic Reach colored by viral cluster.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" />
              <XAxis
                type="number"
                dataKey="hourOfDay"
                name="Hour of Day"
                unit=":00"
                domain={[0, 24]}
                stroke="#6B7280"
                fontSize={11}
              />
              <YAxis
                type="number"
                dataKey="reach"
                name="Organic Reach"
                stroke="#6B7280"
                fontSize={11}
                tickFormatter={formatNumber}
              />
              <ZAxis type="number" dataKey="viralScore" range={[40, 200]} name="Viral Score" />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                contentStyle={{
                  backgroundColor: "#111827",
                  borderColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  color: "#fff",
                }}
                formatter={(value: any, name: any) => [
                  name === "Organic Reach" ? formatNumber(value) : value,
                  name,
                ]}
              />
              <Scatter name="Viral Posts" data={points} fill="#A855F7" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
