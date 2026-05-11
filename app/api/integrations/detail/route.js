import { NextResponse } from "next/server";
import { readJson } from "@/lib/jsonDb";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const integrationId = searchParams.get("integrationId");
  if (!integrationId) {
    return NextResponse.json({ success: false, message: "Integration ID is required" }, { status: 400, headers: corsHeaders });
  }
  const integrations = await readJson("integrations.json");
  const data = integrations.find((item) => item.integrationId === integrationId);
  if (!data) {
    return NextResponse.json({ success: false, message: "Integration not found" }, { status: 404, headers: corsHeaders });
  }
  return NextResponse.json({ success: true, data }, { headers: corsHeaders });
}
