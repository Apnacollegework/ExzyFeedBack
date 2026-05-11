import { NextResponse } from "next/server";
import { readJson } from "@/lib/jsonDb";

function sameDay(date, target) {
  return String(date || "").slice(0, 10) === target;
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ success: false, message: "userId is required" }, { status: 400 });
  }

  const [users, integrations, feedbacks] = await Promise.all([
    readJson("users.json"),
    readJson("integrations.json"),
    readJson("feedbacks.json")
  ]);
  const requester = users.find((user) => user.id === userId);

  if (requester?.role !== "superadmin") {
    return NextResponse.json({ success: false, message: "Superadmin access required" }, { status: 403 });
  }

  const today = new Date().toISOString().slice(0, 10);
  const normalUsers = users.filter((user) => user.role !== "superadmin");
  const integrationCountByUser = new Map();
  const feedbackCountByIntegration = new Map();
  const integrationById = new Map(integrations.map((item) => [item.integrationId, item]));
  const userById = new Map(users.map((user) => [user.id, user]));

  integrations.forEach((integration) => {
    integrationCountByUser.set(integration.userId, (integrationCountByUser.get(integration.userId) || 0) + 1);
  });

  feedbacks.forEach((feedback) => {
    feedbackCountByIntegration.set(feedback.integrationId, (feedbackCountByIntegration.get(feedback.integrationId) || 0) + 1);
  });

  const totalRating = feedbacks.reduce((sum, feedback) => sum + Number(feedback.rating || 0), 0);
  const averageRating = feedbacks.length ? totalRating / feedbacks.length : 0;

  const usersSummary = normalUsers
    .map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role || "user",
      integrations: integrationCountByUser.get(user.id) || 0,
      createdAt: user.createdAt
    }))
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

  const integrationsSummary = integrations
    .map((integration) => ({
      ...integration,
      ownerName: userById.get(integration.userId)?.name || "Unknown",
      ownerEmail: userById.get(integration.userId)?.email || "",
      feedbackCount: feedbackCountByIntegration.get(integration.integrationId) || 0
    }))
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

  const recentFeedbacks = feedbacks
    .map((feedback) => {
      const integration = integrationById.get(feedback.integrationId);
      const owner = integration ? userById.get(integration.userId) : null;
      return {
        ...feedback,
        projectName: integration?.projectName || feedback.integrationId,
        ownerName: owner?.name || "Unknown",
        ownerEmail: owner?.email || ""
      };
    })
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

  return NextResponse.json({
    success: true,
    stats: {
      totalUsers: normalUsers.length,
      totalAccounts: users.length,
      usersWithIntegrations: integrationCountByUser.size,
      totalIntegrations: integrations.length,
      activeIntegrations: integrations.filter((item) => item.status === "active").length,
      totalFeedback: feedbacks.length,
      todayFeedback: feedbacks.filter((item) => sameDay(item.createdAt, today)).length,
      averageRating: Number(averageRating.toFixed(1))
    },
    users: usersSummary,
    integrations: integrationsSummary,
    feedbacks: recentFeedbacks
  });
}
