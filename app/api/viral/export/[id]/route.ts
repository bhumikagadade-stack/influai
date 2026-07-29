import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";
import { AnalysisService } from "@/services/analysisService";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getAuthenticatedUser();
    const jobId = params.id;

    const exportResult = await AnalysisService.exportReport(user.id, jobId);

    return NextResponse.json({ data: exportResult }, { status: 200 });
  } catch (error: any) {
    console.error(`GET /api/viral/export/${params.id} Error:`, error);
    return NextResponse.json({ error: error.message || "Failed to export report." }, { status: 500 });
  }
}
