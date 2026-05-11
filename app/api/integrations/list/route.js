import { NextResponse } from "next/server";
import { readJson } from "@/lib/jsonDb";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");
  const integrations = await readJson("integrations.json");
  const data = userId ? integrations.filter((item) => item.userId === userId) : integrations;
  return NextResponse.json({ success: true, data: data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) });
}
