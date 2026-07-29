import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";
import { AnalysisService } from "@/services/analysisService";

export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser();
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    const historyData = await AnalysisService.getAnalysisHistory(user.id, page, limit);

    return NextResponse.json(historyData, { status: 200 });
  } catch (error: any) {
    console.error("GET /api/viral/history Error:", error);
    return NextResponse.json({ error: error.message || "Failed to fetch analysis history." }, { status: 500 });
  }
}
