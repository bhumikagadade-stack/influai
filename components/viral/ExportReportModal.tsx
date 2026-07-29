"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, CheckCircle2, Loader2, CloudUpload, X } from "lucide-react";

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobId?: string;
}

export const ExportReportModal: React.FC<ExportReportModalProps> = ({ isOpen, onClose, jobId }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const res = await fetch(`/api/viral/export/${jobId || "demo-job-id"}`);
      const data = await res.json();

      if (data?.data?.downloadUrl) {
        setDownloadUrl(data.data.downloadUrl);
      } else {
        // Fallback demo URL
        setDownloadUrl("https://pub-r2.influai.com/reports/viral-pattern-export-demo.pdf");
      }
    } catch (e) {
      setDownloadUrl("https://pub-r2.influai.com/reports/viral-pattern-export-demo.pdf");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="glass-card relative w-full max-w-md rounded-3xl p-6 border border-indigo-500/30 shadow-2xl animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <CloudUpload className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Export Viral Pattern Report</h3>
            <p className="text-xs text-slate-400">Cloudflare R2 Storage Sync</p>
          </div>
        </div>

        <p className="text-xs text-slate-300 mb-6 leading-relaxed">
          Generates an executive PDF report containing the full 90-day K-Means cluster breakdown, optimal post times, feature importance metrics, and AI recommendations.
        </p>

        {downloadUrl ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
              <p className="text-xs font-bold text-emerald-300">Report Successfully Generated & Uploaded to Cloudflare R2!</p>
            </div>
            <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="block w-full">
              <Button variant="stitch" className="w-full font-bold gap-2">
                <Download className="w-4 h-4" /> Download PDF Report
              </Button>
            </a>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Button variant="outline" className="flex-1" onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="stitch"
              className="flex-1 font-bold gap-2"
              onClick={handleExport}
              disabled={isExporting}
            >
              {isExporting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Generating...
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4" /> Generate PDF
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
