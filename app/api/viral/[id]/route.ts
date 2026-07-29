import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AnalysisService } from "@/services/analysisService";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getAuthenticatedUser();
    const jobId = params.id;

    const job = await prisma.analysisJob.findFirst({
      where: { id: jobId, userId: user.id },
      include: {
        socialAccount: true,
        patternResult: {
          include: {
            recommendations: true,
          },
        },
      },
    });

    if (!job) {
      return NextResponse.json({ error: "Analysis job not found." }, { status: 404 });
    }

    return NextResponse.json({ data: job }, { status: 200 });
  } catch (error: any) {
    console.error(`GET /api/viral/${params.id} Error:`, error);
    return NextResponse.json({ error: error.message || "Failed to fetch job details." }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getAuthenticatedUser();
    const jobId = params.id;

    const result = await AnalysisService.deleteAnalysis(user.id, jobId);

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    console.error(`DELETE /api/viral/${params.id} Error:`, error);
    return NextResponse.json({ error: error.message || "Failed to delete analysis." }, { status: 500 });
  }
}
