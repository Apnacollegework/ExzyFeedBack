"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BarChart3, MessageSquareText, Plug, Shield, Star, Users } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { DashboardHeader } from "@/components/dashboard-header";
import { StatsCard } from "@/components/stats-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/lib/utils";

export default function AdminPage() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("ezyfeedback_user");
    if (!stored) {
      router.push("/login");
      return;
    }

    const user = JSON.parse(stored);
    if (user.role !== "superadmin") {
      router.push("/dashboard");
      return;
    }

    fetch(`/api/admin/overview?userId=${user.id}`)
      .then((res) => res.json())
      .then((result) => {
        if (!result.success) {
          router.push("/dashboard");
          return;
        }
        setData(result);
        setLoading(false);
      });
  }, [router]);

  const topIntegrations = useMemo(() => {
    return [...(data?.integrations || [])].sort((a, b) => b.feedbackCount - a.feedbackCount).slice(0, 8);
  }, [data]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AppSidebar />
      <div className="min-w-0 flex-1">
        <DashboardHeader title="Master Dashboard" description="Platform-wide users, integrations, and feedback analytics." showAction={false} />
        <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[1, 2, 3, 4].map((item) => <Skeleton key={item} className="h-28" />)}
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatsCard icon={Users} label="Platform Users" value={data.stats.totalUsers} />
                <StatsCard icon={Shield} label="Users With Integrations" value={data.stats.usersWithIntegrations} tone="emerald" />
                <StatsCard icon={Plug} label="Total Integrations" value={data.stats.totalIntegrations} tone="amber" />
                <StatsCard icon={MessageSquareText} label="Total Feedback" value={data.stats.totalFeedback} tone="slate" />
                <StatsCard icon={BarChart3} label="Today Feedback" value={data.stats.todayFeedback} />
                <StatsCard icon={Star} label="Average Rating" value={data.stats.averageRating} tone="amber" />
                <StatsCard icon={Plug} label="Active Integrations" value={data.stats.activeIntegrations} tone="emerald" />
                <StatsCard icon={Users} label="All Accounts" value={data.stats.totalAccounts} tone="slate" />
              </div>

              <div className="grid gap-6 xl:grid-cols-2">
                <Card>
                  <CardHeader><CardTitle>Users</CardTitle></CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Integrations</TableHead>
                          <TableHead>Joined</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {data.users.map((user) => (
                          <TableRow key={user.id}>
                            <TableCell className="font-medium text-slate-950">{user.name || "-"}</TableCell>
                            <TableCell>{user.email || user.phone || "-"}</TableCell>
                            <TableCell><Badge>{user.integrations}</Badge></TableCell>
                            <TableCell className="whitespace-nowrap">{formatDateTime(user.createdAt)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader><CardTitle>Top Integrations</CardTitle></CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Project</TableHead>
                          <TableHead>Owner</TableHead>
                          <TableHead>Feedback</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {topIntegrations.map((integration) => (
                          <TableRow key={integration.id}>
                            <TableCell>
                              <p className="font-medium text-slate-950">{integration.projectName}</p>
                              <p className="max-w-56 truncate text-xs text-slate-500">{integration.websiteUrl}</p>
                            </TableCell>
                            <TableCell>{integration.ownerName}</TableCell>
                            <TableCell><Badge variant="warning">{integration.feedbackCount}</Badge></TableCell>
                            <TableCell><Badge variant="success">{integration.status}</Badge></TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader><CardTitle>Recent Feedback Across Platform</CardTitle></CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Project</TableHead>
                        <TableHead>Owner</TableHead>
                        <TableHead>Rating</TableHead>
                        <TableHead>Message</TableHead>
                        <TableHead>Page URL</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.feedbacks.slice(0, 25).map((feedback) => (
                        <TableRow key={feedback.id}>
                          <TableCell className="whitespace-nowrap">{formatDateTime(feedback.createdAt)}</TableCell>
                          <TableCell>{feedback.projectName}</TableCell>
                          <TableCell>{feedback.ownerName}</TableCell>
                          <TableCell><Badge variant="warning">{feedback.rating}/5</Badge></TableCell>
                          <TableCell className="min-w-64">{feedback.message || "-"}</TableCell>
                          <TableCell className="max-w-72 truncate">{feedback.pageUrl || "-"}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
