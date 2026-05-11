import { NextResponse } from "next/server";
import { appendJson, readJson } from "@/lib/jsonDb";
import { generateAuthId, generateIntegrationId, generateInternalIntegrationId } from "@/lib/ids";

const validTemplates = ["star_rating", "emoji_feedback", "nps_score", "simple_text"];
const validPositions = ["bottom-right", "bottom-left", "top-right", "top-left", "center"];

export async function POST(request) {
  const body = await request.json();
  const required = ["userId", "projectName", "websiteUrl", "templateType", "buttonText", "popupTitle"];
  const missing = required.find((key) => !String(body[key] || "").trim());

  if (missing) {
    return NextResponse.json({ success: false, message: `${missing} is required` }, { status: 400 });
  }
  if (!validTemplates.includes(body.templateType)) {
    return NextResponse.json({ success: false, message: "Template is required" }, { status: 400 });
  }
  if (body.templateType !== "star_rating") {
    return NextResponse.json({ success: false, message: "This template is coming soon" }, { status: 400 });
  }

  const users = await readJson("users.json");
  if (!users.some((user) => user.id === body.userId)) {
    return NextResponse.json({ success: false, message: "Invalid user" }, { status: 400 });
  }

  try {
    new URL(body.websiteUrl);
  } catch {
    return NextResponse.json({ success: false, message: "Website URL is invalid" }, { status: 400 });
  }

  const now = new Date().toISOString();
  const integration = {
    id: generateInternalIntegrationId(),
    userId: body.userId,
    integrationId: generateIntegrationId(),
    authId: generateAuthId(),
    projectName: String(body.projectName).trim(),
    websiteUrl: String(body.websiteUrl).trim(),
    templateType: body.templateType,
    position: validPositions.includes(body.position) ? body.position : "bottom-right",
    primaryColor: body.primaryColor || "#4f46e5",
    showDesktopButton: body.showDesktopButton !== false,
    buttonText: String(body.buttonText).trim(),
    popupTitle: String(body.popupTitle).trim(),
    popupDescription: String(body.popupDescription || "").trim(),
    allowName: Boolean(body.allowName),
    allowUserId: Boolean(body.allowUserId),
    allowExtraParam1: Boolean(body.allowExtraParam1),
    allowExtraParam2: Boolean(body.allowExtraParam2),
    status: "active",
    createdAt: now,
    updatedAt: now
  };

  await appendJson("integrations.json", integration);
  return NextResponse.json({ success: true, integration });
}
