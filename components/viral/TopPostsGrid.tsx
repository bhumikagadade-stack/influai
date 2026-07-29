"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flame, Eye, ThumbsUp, MessageSquare, ExternalLink, Video, Image as ImageIcon } from "lucide-react";
import { formatNumber } from "@/lib/utils";

interface TopPostsGridProps {
  posts: Array<{
    id: string;
    caption: string;
    postType: string;
    publishedAt: string;
    mediaUrl?: string;
    permalink?: string;
    visualPattern?: string;
    reach: number;
    likes: number;
    engagementRate: number;
    viralScore: number;
  }>;
}

export const TopPostsGrid: React.FC<TopPostsGridProps> = ({ posts }) => {
  const topHits = posts || [];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-rose-500 fill-rose-500" />
            Top Performing Posts Analyzed
          </h2>
          <p className="text-xs text-slate-400">
            Top viral breakout hits extracted from 90-day performance dataset.
          </p>
        </div>
        <Badge variant="purple" className="text-xs">
          Top {topHits.length} Outliers
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {topHits.map((post) => (
          <Card key={post.id} className="glass-card-hover group relative overflow-hidden flex flex-col justify-between">
            {/* Header Image / Media Overlay */}
            <div className="relative h-40 w-full overflow-hidden rounded-xl bg-slate-900 mb-3 border border-slate-800">
              <img
                src={post.mediaUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe"}
                alt="Post thumbnail"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

              {/* Badges Overlay */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <Badge variant="purple" className="py-0.5 px-2 text-[10px]">
                  {post.postType === "REEL" || post.postType === "VIDEO" ? (
                    <Video className="w-3 h-3 mr-1" />
                  ) : (
                    <ImageIcon className="w-3 h-3 mr-1" />
                  )}
                  {post.postType}
                </Badge>
              </div>

              <div className="absolute top-3 right-3">
                <Badge variant="emerald" className="py-0.5 px-2 text-[10px] font-bold">
                  <Flame className="w-3 h-3 mr-1 fill-emerald-400" />
                  {post.viralScore} Viral Score
                </Badge>
              </div>

              <div className="absolute bottom-2 left-3 right-3">
                <span className="text-[10px] text-slate-300 bg-slate-950/70 backdrop-blur-md px-2 py-1 rounded-md font-mono border border-slate-800/80">
                  Pattern: {post.visualPattern || "Dynamic Hook + Overlay"}
                </span>
              </div>
            </div>

            {/* Caption */}
            <p className="text-xs text-slate-300 line-clamp-2 mb-3 leading-relaxed">
              {post.caption}
            </p>

            {/* Metrics Breakdown */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800/80 text-center text-xs">
              <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/40">
                <span className="text-[10px] text-slate-400 block flex items-center justify-center gap-1">
                  <Eye className="w-3 h-3 text-cyan-400" /> Reach
                </span>
                <span className="font-extrabold text-white">{formatNumber(post.reach)}</span>
              </div>

              <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/40">
                <span className="text-[10px] text-slate-400 block flex items-center justify-center gap-1">
                  <ThumbsUp className="w-3 h-3 text-indigo-400" /> Likes
                </span>
                <span className="font-extrabold text-white">{formatNumber(post.likes)}</span>
              </div>

              <div className="bg-slate-900/60 p-1.5 rounded-lg border border-slate-800/40">
                <span className="text-[10px] text-slate-400 block flex items-center justify-center gap-1">
                  <MessageSquare className="w-3 h-3 text-emerald-400" /> ER%
                </span>
                <span className="font-extrabold text-emerald-400">{post.engagementRate}%</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
