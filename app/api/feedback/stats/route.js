import { NextResponse } from "next/server";
import { readJson } from "@/lib/jsonDb";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");
  if (!userId) {
    return NextResponse.json({ success: false, message: "userId is required" }, { status: 400 });
  }

  const integrations = (await readJson("integrations.json")).filter((item) => item.userId === userId);
  const allowed = new Set(integrations.map((item) => item.integrationId));
  const feedbacks = (await readJson("feedbacks.json")).filter((item) => allowed.has(item.integrationId));
  const today = new Date().toISOString().slice(0, 10);
  const total = feedbacks.length;
  const average = total ? feedbacks.reduce((sum, item) => sum + Number(item.rating || 0), 0) / total : 0;

  return NextResponse.json({
    success: true,
    stats: {
      totalFeedback: total,
      averageRating: Number(average.toFixed(1)),
      todayFeedback: feedbacks.filter((item) => item.createdAt?.slice(0, 10) === today).length,
      totalIntegrations: integrations.length
    }
  });
}
