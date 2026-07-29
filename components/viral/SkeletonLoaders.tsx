"use client";

import React from "react";
import { Card } from "@/components/ui/card";

export const SkeletonLoaders: React.FC = () => {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Metrics Summary Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="h-32 bg-slate-900/40 border-slate-800" />
        ))}
      </div>

      {/* Main Charts Skeleton Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="h-80 bg-slate-900/40 border-slate-800" />
        <Card className="h-80 bg-slate-900/40 border-slate-800" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="h-80 bg-slate-900/40 border-slate-800" />
        <Card className="h-80 bg-slate-900/40 border-slate-800" />
      </div>

      {/* Top Posts Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="h-64 bg-slate-900/40 border-slate-800" />
        ))}
      </div>
    </div>
  );
};
