import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";
import { AnalysisService } from "@/services/analysisService";

export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser();
    const { searchParams } = new URL(req.url);
    const socialAccountId = searchParams.get("socialAccountId") || undefined;

    const latestResult = await AnalysisService.getLatestAnalysis(user.id, socialAccountId);

    if (!latestResult) {
      return NextResponse.json(
        {
          message: "No completed analysis found. Please run an analysis first.",
          data: null,
        },
        { status: 200 }
      );
    }

    return NextResponse.json({ data: latestResult }, { status: 200 });
  } catch (error: any) {
    console.error("GET /api/viral/latest Error:", error);
    return NextResponse.json({ error: error.message || "Failed to fetch latest analysis." }, { status: 500 });
  }
}
