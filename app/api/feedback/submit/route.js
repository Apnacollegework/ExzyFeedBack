import { NextResponse } from "next/server";
import { appendJson, readJson } from "@/lib/jsonDb";
import { generateFeedbackId } from "@/lib/ids";
import { detectDevice } from "@/lib/utils";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

export async function POST(request) {
  const body = await request.json();
  const rating = Number(body.rating);

  if (!body.integrationId) return NextResponse.json({ success: false, message: "Integration ID is required" }, { status: 400, headers: corsHeaders });
  if (!body.authId) return NextResponse.json({ success: false, message: "Auth ID is required" }, { status: 400, headers: corsHeaders });
  if (!rating) return NextResponse.json({ success: false, message: "Rating is required" }, { status: 400, headers: corsHeaders });
  if (rating < 1 || rating > 5) return NextResponse.json({ success: false, message: "Rating must be 1 to 5" }, { status: 400, headers: corsHeaders });
  if (String(body.message || "").length > 500) return NextResponse.json({ success: false, message: "Message max length is 500" }, { status: 400, headers: corsHeaders });

  const integrations = await readJson("integrations.json");
  const integration = integrations.find((item) => item.integrationId === body.integrationId);
  if (!integration || integration.authId !== body.authId) {
    return NextResponse.json({ success: false, message: "Invalid integration credentials" }, { status: 403, headers: corsHeaders });
  }

  const userAgent = request.headers.get("user-agent") || "";
  const feedback = {
    id: generateFeedbackId(),
    integrationId: body.integrationId,
    authId: body.authId,
    rating,
    message: String(body.message || "").trim(),
    name: String(body.name || "").trim(),
    userId: String(body.userId || "").trim(),
    extraParam1: String(body.extraParam1 || "").trim(),
    extraParam2: String(body.extraParam2 || "").trim(),
    pageUrl: String(body.pageUrl || request.headers.get("referer") || "").trim(),
    deviceType: String(body.deviceType || detectDevice(userAgent)).trim(),
    browser: String(body.browser || userAgent).slice(0, 120),
    createdAt: new Date().toISOString()
  };

  await appendJson("feedbacks.json", feedback);
  return NextResponse.json({ success: true, message: "Feedback submitted successfully" }, { headers: corsHeaders });
}
