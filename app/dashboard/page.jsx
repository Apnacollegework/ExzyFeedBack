"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BarChart3, MessageSquareText, Plug, Star } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { DashboardHeader } from "@/components/dashboard-header";
import { FeedbackTable } from "@/components/feedback-table";
import { IntegrationCard } from "@/components/integration-card";
import { StatsCard } from "@/components/stats-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [integrations, setIntegrations] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("ezyfeedback_user");
    if (!stored) {
      router.push("/login");
      return;
    }
    const parsed = JSON.parse(stored);
    setUser(parsed);
    Promise.all([
      fetch(`/api/feedback/stats?userId=${parsed.id}`).then((res) => res.json()),
      fetch(`/api/integrations/list?userId=${parsed.id}`).then((res) => res.json()),
      fetch(`/api/feedback/list?userId=${parsed.id}`).then((res) => res.json())
    ]).then(([statsResult, integrationResult, feedbackResult]) => {
      setStats(statsResult.stats);
      setIntegrations(integrationResult.data || []);
      setFeedbacks(feedbackResult.data || []);
      setLoading(false);
    });
  }, [router]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AppSidebar />
      <div className="min-w-0 flex-1">
        <DashboardHeader title={`Welcome${user?.name ? `, ${user.name}` : ""}`} description="Track integrations and customer feedback." />
        <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid gap-4 md:grid-cols-4">{[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-28" />)}</div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatsCard icon={Plug} label="Total Integrations" value={stats?.totalIntegrations || 0} />
              <StatsCard icon={MessageSquareText} label="Total Feedback" value={stats?.totalFeedback || 0} tone="emerald" />
              <StatsCard icon={Star} label="Average Rating" value={stats?.averageRating || 0} tone="amber" />
              <StatsCard icon={BarChart3} label="Today Feedback" value={stats?.todayFeedback || 0} tone="slate" />
            </div>
          )}

          <div id="integrations" className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">Recent integrations</h2>
              <p className="text-sm text-slate-500">Your newest feedback widgets.</p>
            </div>
            <Button asChild><Link href="/setup">Start New Feedback Integration</Link></Button>
          </div>

          {!loading && integrations.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="font-medium text-slate-950">No feedback integrations yet.</p>
                <p className="mt-1 text-sm text-slate-500">Create your first feedback widget and start collecting feedback from your website.</p>
                <Button asChild className="mt-5"><Link href="/setup">Start New Integration</Link></Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {integrations.slice(0, 3).map((integration) => <IntegrationCard key={integration.id} integration={integration} />)}
            </div>
          )}

          <Card>
            <CardHeader><CardTitle>Recent feedbacks</CardTitle></CardHeader>
            <CardContent><FeedbackTable feedbacks={feedbacks.slice(0, 6)} integrations={integrations} /></CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
