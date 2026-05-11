import { NextResponse } from "next/server";
import { readJson } from "@/lib/jsonDb";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const integrationId = searchParams.get("integrationId");
  const userId = searchParams.get("userId");
  const feedbacks = await readJson("feedbacks.json");
  let data = feedbacks;

  if (integrationId) {
    data = data.filter((item) => item.integrationId === integrationId);
  }

  if (userId) {
    const integrations = await readJson("integrations.json");
    const allowed = new Set(integrations.filter((item) => item.userId === userId).map((item) => item.integrationId));
    data = data.filter((item) => allowed.has(item.integrationId));
  }

  return NextResponse.json({ success: true, data: data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) });
}
