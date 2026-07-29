"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Flame, BarChart3, Bot, Zap } from "lucide-react";

interface EmptyStateProps {
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onAnalyze, isAnalyzing }) => {
  return (
    <div className="glass-card rounded-3xl p-10 text-center border border-indigo-500/20 max-w-3xl mx-auto my-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/10">
        <Sparkles className="w-8 h-8 text-indigo-400" />
      </div>

      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
        No Viral Analysis Recorded Yet
      </h2>

      <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
        Connect your Instagram or YouTube account and trigger the 90-day Machine Learning engine to discover optimal post timing, visual patterns, and virality factors.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-left max-w-2xl mx-auto">
        <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80">
          <Flame className="w-5 h-5 text-rose-400 mb-2" />
          <h4 className="text-xs font-bold text-white mb-1">Outlier Filtering</h4>
          <p className="text-[11px] text-slate-400">Removes viral anomalies via Isolation Forest.</p>
        </div>

        <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80">
          <BarChart3 className="w-5 h-5 text-cyan-400 mb-2" />
          <h4 className="text-xs font-bold text-white mb-1">K-Means Clusters</h4>
          <p className="text-[11px] text-slate-400">Groups posts into 3 performance clusters.</p>
        </div>

        <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80">
          <Zap className="w-5 h-5 text-amber-400 mb-2" />
          <h4 className="text-xs font-bold text-white mb-1">Action Playbooks</h4>
          <p className="text-[11px] text-slate-400">Actionable recommendations prioritized by impact.</p>
        </div>
      </div>

      <Button
        variant="stitch"
        size="lg"
        onClick={onAnalyze}
        disabled={isAnalyzing}
        className="font-bold text-base px-8 py-6 shadow-xl shadow-indigo-500/20"
      >
        <Sparkles className="w-5 h-5 mr-2" />
        Analyze Last 90 Days Now
      </Button>
    </div>
  );
};
