"use client";

import React, { useState, useEffect } from "react";
import { HeaderSection } from "@/components/viral/HeaderSection";
import { MetricsSummary } from "@/components/viral/MetricsSummary";
import { PerformanceDistributionChart } from "@/components/viral/PerformanceDistributionChart";
import { EngagementTrendChart } from "@/components/viral/EngagementTrendChart";
import { FeatureImportanceChart } from "@/components/viral/FeatureImportanceChart";
import { ClusterVisualizationChart } from "@/components/viral/ClusterVisualizationChart";
import { TopPostsGrid } from "@/components/viral/TopPostsGrid";
import { RecommendationCards } from "@/components/viral/RecommendationCards";
import { ExportReportModal } from "@/components/viral/ExportReportModal";
import { SkeletonLoaders } from "@/components/viral/SkeletonLoaders";
import { EmptyState } from "@/components/viral/EmptyState";
import { Flame, ShieldCheck } from "lucide-react";

export default function ViralPatternDetectorPage() {
  const [selectedAccount, setSelectedAccount] = useState<string>("INSTAGRAM");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [activeJobId, setActiveJobId] = useState<string | null>(null);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);

  // Fetch latest analysis on mount or account change
  useEffect(() => {
    fetchLatestAnalysis();
  }, [selectedAccount]);

  // Poll analysis job status when job is running
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAnalyzing && activeJobId) {
      interval = setInterval(async () => {
        try {
          const res = await fetch(`/api/viral/${activeJobId}`);
          const json = await res.json();
          const job = json?.data;

          if (job) {
            setProgress(job.progress || 50);
            if (job.status === "COMPLETED") {
              setIsAnalyzing(false);
              setActiveJobId(null);
              fetchLatestAnalysis();
            } else if (job.status === "FAILED") {
              setIsAnalyzing(false);
              setActiveJobId(null);
              alert(`Analysis job failed: ${job.errorMessage || "Unknown error"}`);
            }
          }
        } catch (e) {
          console.error("Error polling analysis job:", e);
        }
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isAnalyzing, activeJobId]);

  const fetchLatestAnalysis = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/viral/latest`);
      const json = await res.json();
      if (json?.data) {
        setAnalysisData(json.data);
      } else {
        setAnalysisData(null);
      }
    } catch (error) {
      console.error("Failed to fetch latest analysis:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyzeClick = async () => {
    setIsAnalyzing(true);
    setProgress(15);
    try {
      const res = await fetch("/api/viral/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ platform: selectedAccount }),
      });
      const data = await res.json();

      if (data?.jobId) {
        setActiveJobId(data.jobId);
      } else {
        // Fallback simulate progress if immediate response
        setTimeout(() => {
          fetchLatestAnalysis();
          setIsAnalyzing(false);
        }, 3000);
      }
    } catch (e) {
      console.error("Error triggering analysis:", e);
      setIsAnalyzing(false);
    }
  };

  const patternResult = analysisData?.patternResult;
  const topPosts = analysisData?.topPosts || [];
  const recommendations = patternResult?.recommendations || [];
  const clusterData = patternResult?.clusterData || {};
  const featureImportance = patternResult?.featureImportance || [];

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 p-4 sm:p-8 lg:p-12 relative font-sans selection:bg-indigo-500/30">
      {/* Background Decor Ambient Elements */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Navigation Bar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-white">Influde<span className="text-indigo-400">AI</span></span>
              <span className="text-[10px] block text-slate-400 font-mono">VIRAL PATTERN DETECTOR MODULE</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-emerald-400 flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20 font-semibold">
              <ShieldCheck className="w-4 h-4" /> System Production Ready
            </span>
          </div>
        </div>

        {/* 1. Header Section */}
        <HeaderSection
          onAnalyze={handleAnalyzeClick}
          isAnalyzing={isAnalyzing}
          progress={progress}
          selectedAccount={selectedAccount}
          onSelectAccount={setSelectedAccount}
          onOpenExportModal={() => setIsExportModalOpen(true)}
        />

        {/* Loading State Skeleton */}
        {isLoading ? (
          <SkeletonLoaders />
        ) : !patternResult ? (
          /* Empty State */
          <EmptyState onAnalyze={handleAnalyzeClick} isAnalyzing={isAnalyzing} />
        ) : (
          /* Main Dashboard UI */
          <>
            {/* 2. Metrics Summary */}
            <MetricsSummary patternResult={patternResult} />

            {/* 3. Visualizations Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <PerformanceDistributionChart clusterData={clusterData} />
              <EngagementTrendChart topPosts={topPosts} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <FeatureImportanceChart featureImportance={featureImportance} />
              <ClusterVisualizationChart clusterData={clusterData} />
            </div>

            {/* 4. Top Performing Posts Grid */}
            <TopPostsGrid posts={topPosts} />

            {/* 5. AI Recommendation Cards */}
            <RecommendationCards recommendations={recommendations} />
          </>
        )}
      </div>

      {/* Export PDF Modal */}
      <ExportReportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        jobId={analysisData?.jobId}
      />
    </div>
  );
}
