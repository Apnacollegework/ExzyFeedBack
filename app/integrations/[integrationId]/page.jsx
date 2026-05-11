"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { AppSidebar } from "@/components/app-sidebar";
import { CopyScriptCard } from "@/components/copy-script-card";
import { DashboardHeader } from "@/components/dashboard-header";
import { FeedbackTable } from "@/components/feedback-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function IntegrationDetailPage() {
  const { integrationId } = useParams();
  const router = useRouter();
  const [integration, setIntegration] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("ezyfeedback_user")) {
      router.push("/login");
      return;
    }
    Promise.all([
      fetch(`/api/integrations/detail?integrationId=${integrationId}`).then((res) => res.json()),
      fetch(`/api/feedback/list?integrationId=${integrationId}`).then((res) => res.json())
    ]).then(([detail, list]) => {
      if (!detail.success) toast.error(detail.message || "Integration not found");
      setIntegration(detail.data);
      setFeedbacks(list.data || []);
      setLoading(false);
    });
  }, [integrationId, router]);

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || (typeof window !== "undefined" ? window.location.origin : "");
  const snippets = useMemo(() => {
    if (!integration) return {};
    return {
      script: `<script\n  src="${baseUrl}/widget.js"\n  data-integration-id="${integration.integrationId}"\n  data-auth-id="${integration.authId}">\n</script>`,
      basic: `<button onclick="InitiateFeedback()">Give Feedback</button>`,
      advanced: `InitiateFeedback({\n  name: "Rahul Sharma",\n  userId: "USER_101",\n  extraParam1: "Premium Plan",\n  extraParam2: "Delhi Branch"\n})`
    };
  }, [baseUrl, integration]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AppSidebar />
      <div className="min-w-0 flex-1">
        <DashboardHeader title="Integration Detail" description="Install this script on your website." />
        <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          {loading ? <Skeleton className="h-48" /> : integration ? (
            <>
              <Card>
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <CardTitle>{integration.projectName}</CardTitle>
                      <p className="mt-1 text-sm text-slate-500">{integration.websiteUrl}</p>
                    </div>
                    <Badge variant="success">{integration.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                  <Info label="Integration ID" value={integration.integrationId} />
                  <Info label="Auth ID" value={integration.authId} />
                  <Info label="Template" value={integration.templateType.replaceAll("_", " ")} />
                  <Info label="Position" value={integration.position} />
                  <Info label="Desktop Button" value={integration.showDesktopButton === false ? "Hidden" : "Shown automatically"} />
                </CardContent>
              </Card>

              <div className="grid gap-4 lg:grid-cols-2">
                <CopyScriptCard title="Script Code" value={snippets.script} />
                <CopyScriptCard title="Basic Usage" value={snippets.basic} />
                <CopyScriptCard title="Optional Metadata Usage" value={snippets.advanced} />
                <Card>
                  <CardHeader><CardTitle>Metadata Enabled</CardTitle></CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {integration.allowName ? <Badge>Name</Badge> : null}
                    {integration.allowUserId ? <Badge>User ID</Badge> : null}
                    {integration.allowExtraParam1 ? <Badge>Extra Param 1</Badge> : null}
                    {integration.allowExtraParam2 ? <Badge>Extra Param 2</Badge> : null}
                    {integration.showDesktopButton === false ? <Badge variant="secondary">Desktop button hidden</Badge> : <Badge variant="success">Desktop button auto shown</Badge>}
                    {!integration.allowName && !integration.allowUserId && !integration.allowExtraParam1 && !integration.allowExtraParam2 ? <Badge variant="secondary">None</Badge> : null}
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between gap-4">
                    <CardTitle>Feedback for this integration</CardTitle>
                    <Button variant="outline" onClick={() => router.refresh()}>Refresh</Button>
                  </div>
                </CardHeader>
                <CardContent><FeedbackTable feedbacks={feedbacks} integrations={[integration]} /></CardContent>
              </Card>
            </>
          ) : (
            <Card><CardContent className="p-8 text-center">Integration not found.</CardContent></Card>
          )}
        </main>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return <div className="rounded-lg border border-slate-200 p-4"><p className="text-sm text-slate-500">{label}</p><p className="mt-1 break-all font-mono text-sm text-slate-950">{value}</p></div>;
}
