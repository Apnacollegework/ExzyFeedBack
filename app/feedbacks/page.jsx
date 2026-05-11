"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AppSidebar } from "@/components/app-sidebar";
import { DashboardHeader } from "@/components/dashboard-header";
import { FeedbackTable } from "@/components/feedback-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

export default function FeedbacksPage() {
  const router = useRouter();
  const [integrations, setIntegrations] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ integrationId: "all", rating: "all", device: "all", date: "" });

  useEffect(() => {
    const stored = localStorage.getItem("ezyfeedback_user");
    if (!stored) {
      router.push("/login");
      return;
    }
    const user = JSON.parse(stored);
    Promise.all([
      fetch(`/api/integrations/list?userId=${user.id}`).then((res) => res.json()),
      fetch(`/api/feedback/list?userId=${user.id}`).then((res) => res.json())
    ]).then(([integrationResult, feedbackResult]) => {
      setIntegrations(integrationResult.data || []);
      setFeedbacks(feedbackResult.data || []);
      setLoading(false);
    });
  }, [router]);

  const filtered = useMemo(() => {
    return feedbacks.filter((item) => {
      if (filters.integrationId !== "all" && item.integrationId !== filters.integrationId) return false;
      if (filters.rating !== "all" && String(item.rating) !== filters.rating) return false;
      if (filters.device !== "all" && item.deviceType !== filters.device) return false;
      if (filters.date && item.createdAt?.slice(0, 10) !== filters.date) return false;
      return true;
    });
  }, [feedbacks, filters]);

  function update(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AppSidebar />
      <div className="min-w-0 flex-1">
        <DashboardHeader title="Feedbacks" description="Browse visitor feedback across all integrations." />
        <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <Card>
            <CardHeader><CardTitle>Filters</CardTitle></CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-4">
              <Field label="Integration">
                <Select value={filters.integrationId} onChange={(e) => update("integrationId", e.target.value)}>
                  <option value="all">All integrations</option>
                  {integrations.map((item) => <option key={item.id} value={item.integrationId}>{item.projectName}</option>)}
                </Select>
              </Field>
              <Field label="Rating">
                <Select value={filters.rating} onChange={(e) => update("rating", e.target.value)}>
                  <option value="all">All ratings</option>
                  {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} stars</option>)}
                </Select>
              </Field>
              <Field label="Device">
                <Select value={filters.device} onChange={(e) => update("device", e.target.value)}>
                  <option value="all">All devices</option>
                  <option value="desktop">Desktop</option>
                  <option value="mobile">Mobile</option>
                </Select>
              </Field>
              <Field label="Date">
                <Input type="date" value={filters.date} onChange={(e) => update("date", e.target.value)} />
              </Field>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>All feedback</CardTitle></CardHeader>
            <CardContent>{loading ? <Skeleton className="h-56" /> : <FeedbackTable feedbacks={filtered} integrations={integrations} />}</CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return <div className="space-y-2"><Label>{label}</Label>{children}</div>;
}
