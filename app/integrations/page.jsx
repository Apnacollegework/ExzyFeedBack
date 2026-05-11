"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppSidebar } from "@/components/app-sidebar";
import { DashboardHeader } from "@/components/dashboard-header";
import { IntegrationCard } from "@/components/integration-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function IntegrationsPage() {
  const router = useRouter();
  const [integrations, setIntegrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("ezyfeedback_user");
    if (!stored) {
      router.push("/login");
      return;
    }
    const user = JSON.parse(stored);
    fetch(`/api/integrations/list?userId=${user.id}`)
      .then((res) => res.json())
      .then((result) => {
        setIntegrations(result.data || []);
        setLoading(false);
      });
  }, [router]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AppSidebar />
      <div className="min-w-0 flex-1">
        <DashboardHeader title="Integrations" description="Manage every feedback widget you have created." />
        <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">All integrations</h2>
              <p className="text-sm text-slate-500">Open setup instructions or create a new widget.</p>
            </div>
            <Button asChild><Link href="/setup">Create Integration</Link></Button>
          </div>

          {loading ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((item) => <Skeleton key={item} className="h-56" />)}
            </div>
          ) : integrations.length ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {integrations.map((integration) => <IntegrationCard key={integration.id} integration={integration} />)}
            </div>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="font-medium text-slate-950">No feedback integrations yet.</p>
                <p className="mt-1 text-sm text-slate-500">Create your first feedback widget and start collecting feedback from your website.</p>
                <Button asChild className="mt-5"><Link href="/setup">Start New Integration</Link></Button>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
}
