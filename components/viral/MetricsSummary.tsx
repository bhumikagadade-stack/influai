"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Calendar, Video, Sparkles, TrendingUp, Hash } from "lucide-react";

interface MetricsSummaryProps {
  patternResult: {
    confidenceScore: number;
    bestPostingTime: string;
    bestWeekday: string;
    bestCaptionLength: number;
    bestHashtagCount: number;
    bestContentType: string;
    bestVisualPattern: string;
  };
}

export const MetricsSummary: React.FC<MetricsSummaryProps> = ({ patternResult }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* 1. AI Confidence Score */}
      <Card className="glass-card-hover border-indigo-500/30 relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            AI Model Confidence
          </span>
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-white tracking-tight">
            {patternResult.confidenceScore}%
          </span>
          <Badge variant="emerald" className="text-[10px]">
            High Accuracy
          </Badge>
        </div>
        <p className="text-xs text-slate-400 mt-2">
          Based on 90-day dataset normalized with outlier removal.
        </p>
      </Card>

      {/* 2. Best Posting Time & Weekday */}
      <Card className="glass-card-hover border-cyan-500/30 relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Optimal Post Time
          </span>
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
            <Clock className="w-4 h-4" />
          </div>
        </div>
        <div className="text-xl font-bold text-white tracking-tight">
          {patternResult.bestPostingTime}
        </div>
        <div className="flex items-center gap-2 mt-2">
          <Badge variant="cyan" className="text-[10px]">
            <Calendar className="w-3 h-3 mr-1" />
            Every {patternResult.bestWeekday}
          </Badge>
          <span className="text-xs text-slate-400">3.4x Reach Spikes</span>
        </div>
      </Card>

      {/* 3. Best Content Format & Visuals */}
      <Card className="glass-card-hover border-purple-500/30 relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Top Content Format
          </span>
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
            <Video className="w-4 h-4" />
          </div>
        </div>
        <div className="text-xl font-bold text-white tracking-tight">
          {patternResult.bestContentType}
        </div>
        <p className="text-xs text-purple-300 font-medium mt-2 truncate">
          Pattern: {patternResult.bestVisualPattern}
        </p>
      </Card>

      {/* 4. Best Caption Length & Hashtags */}
      <Card className="glass-card-hover border-emerald-500/30 relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Caption & Hashtags
          </span>
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
            <Hash className="w-4 h-4" />
          </div>
        </div>
        <div className="text-xl font-bold text-white tracking-tight">
          ~{patternResult.bestCaptionLength} Chars
        </div>
        <div className="flex items-center gap-2 mt-2">
          <Badge variant="emerald" className="text-[10px]">
            {patternResult.bestHashtagCount} Hashtags Max
          </Badge>
          <span className="text-xs text-slate-400">Optimal Density</span>
        </div>
      </Card>
    </div>
  );
};
