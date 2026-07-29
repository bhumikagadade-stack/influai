"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, RefreshCw, Instagram, Youtube, Twitter, Download, Flame } from "lucide-react";

interface HeaderSectionProps {
  onAnalyze: () => void;
  isAnalyzing: boolean;
  progress: number;
  selectedAccount: string;
  onSelectAccount: (acc: string) => void;
  onOpenExportModal: () => void;
}

export const HeaderSection: React.FC<HeaderSectionProps> = ({
  onAnalyze,
  isAnalyzing,
  progress,
  selectedAccount,
  onSelectAccount,
  onOpenExportModal,
}) => {
  return (
    <div className="relative glass-card rounded-3xl p-6 sm:p-8 overflow-hidden border border-indigo-500/20 mb-8">
      {/* Ambient background glow elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Title & Badge */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Badge variant="purple" className="py-1 px-3">
              <Flame className="w-3.5 h-3.5 mr-1 text-purple-400 fill-purple-400" />
              Machine Learning Engine v2.4
            </Badge>
            <span className="text-xs text-slate-400 font-mono">90-Day Deep Analysis</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            Viral Pattern <span className="gradient-text">Detector</span>
          </h1>

          <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            Continuously ingests multi-platform metrics, cleans anomalies, runs K-Means clustering, and derives algorithmic rules driving peak engagement.
          </p>
        </div>

        {/* Action Controls & Account Switcher */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Account Selector */}
          <div className="flex items-center bg-slate-900/80 rounded-xl p-1 border border-slate-800 backdrop-blur-md">
            <button
              onClick={() => onSelectAccount("INSTAGRAM")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                selectedAccount === "INSTAGRAM"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              Instagram
            </button>
            <button
              onClick={() => onSelectAccount("YOUTUBE")}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                selectedAccount === "YOUTUBE"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Youtube className="w-4 h-4 text-red-500" />
              YouTube
            </button>
          </div>

          {/* Export Report Modal Trigger */}
          <Button variant="outline" size="lg" onClick={onOpenExportModal} className="text-xs font-bold gap-2">
            <Download className="w-4 h-4 text-indigo-400" />
            Export Report
          </Button>

          {/* Primary 90-Day Analysis Trigger Button */}
          <Button
            variant="stitch"
            size="lg"
            onClick={onAnalyze}
            disabled={isAnalyzing}
            className="group relative overflow-hidden"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin text-white" />
                Analyzing 90 Days ({progress}%)
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2 text-cyan-300 group-hover:rotate-12 transition-transform" />
                Analyze Last 90 Days
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Live Pipeline Progress Bar */}
      {isAnalyzing && (
        <div className="mt-6 pt-4 border-t border-slate-800/80">
          <div className="flex justify-between items-center text-xs text-slate-300 mb-2 font-mono">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              Running 11-step ML pipeline: Normalization & Outlier Filter...
            </span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden p-0.5 border border-slate-800">
            <div
              className="bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 h-full rounded-full transition-all duration-500 shadow-sm shadow-cyan-500/50"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
