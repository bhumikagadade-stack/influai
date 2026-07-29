import { Queue } from "bullmq";
import { redisConnection } from "./redis";

export const VIRAL_ANALYSIS_QUEUE_NAME = "viral-analysis-queue";

export const viralAnalysisQueue = new Queue(VIRAL_ANALYSIS_QUEUE_NAME, {
  connection: redisConnection,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 2000,
    },
    removeOnComplete: 100,
    removeOnFail: 500,
  },
});

export async function addViralAnalysisJob(userId: string, socialAccountId: string, jobId: string) {
  return await viralAnalysisQueue.add(
    "analyze-viral-patterns",
    {
      userId,
      socialAccountId,
      jobId,
    },
    {
      jobId,
    }
  );
}
