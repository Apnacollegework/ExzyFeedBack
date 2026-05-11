"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AppSidebar } from "@/components/app-sidebar";
import { DashboardHeader } from "@/components/dashboard-header";
import { FeedbackPreview } from "@/components/feedback-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup } from "@/components/ui/radio-group";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { TabList } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const tabs = ["Project", "Template", "Design", "Metadata", "Preview"];

export default function SetupPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Project");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    projectName: "",
    websiteUrl: "",
    templateType: "star_rating",
    position: "bottom-right",
    primaryColor: "#4f46e5",
    showDesktopButton: true,
    buttonText: "Give Feedback",
    popupTitle: "How was your experience?",
    popupDescription: "Share your feedback with us.",
    allowName: true,
    allowUserId: true,
    allowExtraParam1: true,
    allowExtraParam2: true
  });

  useEffect(() => {
    const stored = localStorage.getItem("ezyfeedback_user");
    if (!stored) router.push("/login");
    else setUser(JSON.parse(stored));
  }, [router]);

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function validate() {
    if (!form.projectName.trim()) return "Project name is required";
    if (!form.websiteUrl.trim()) return "Website URL is required";
    if (!form.templateType) return "Template is required";
    if (!form.popupTitle.trim()) return "Popup title is required";
    if (!form.buttonText.trim()) return "Button text is required";
    return "";
  }

  async function submit() {
    const message = validate();
    if (message) return toast.error(message);
    setLoading(true);
    const response = await fetch("/api/integrations/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id, ...form })
    });
    const result = await response.json();
    setLoading(false);
    if (!result.success) return toast.error(result.message || "Unable to create integration");
    toast.success("Integration created");
    router.push(`/integrations/${result.integration.integrationId}`);
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AppSidebar />
      <div className="min-w-0 flex-1">
        <DashboardHeader title="Create Integration" description="Customize your feedback popup before installing it." />
        <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <TabList tabs={tabs} active={activeTab} onChange={setActiveTab} />

          <Card>
            <CardHeader>
              <CardTitle>{activeTab}</CardTitle>
              <CardDescription>{activeTab === "Metadata" ? "These fields are optional. Your client website can pass them when calling InitiateFeedback()." : "Complete this step and preview before publishing."}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {activeTab === "Project" ? (
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Project Name"><Input value={form.projectName} onChange={(e) => update("projectName", e.target.value)} placeholder="My Website Feedback" /></Field>
                  <Field label="Website URL"><Input value={form.websiteUrl} onChange={(e) => update("websiteUrl", e.target.value)} placeholder="https://example.com" /></Field>
                </div>
              ) : null}

              {activeTab === "Template" ? (
                <RadioGroup
                  value={form.templateType}
                  onValueChange={(value) => value === "star_rating" ? update("templateType", value) : toast.info("This template is coming soon")}
                  options={[
                    { value: "star_rating", label: "Star Rating", description: "Fully available for MVP." },
                    { value: "emoji_feedback", label: "Emoji Feedback", description: "Coming soon." },
                    { value: "nps_score", label: "NPS Score", description: "Coming soon." },
                    { value: "simple_text", label: "Simple Text Feedback", description: "Coming soon." }
                  ]}
                />
              ) : null}

              {activeTab === "Design" ? (
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Primary Color"><Input type="color" value={form.primaryColor} onChange={(e) => update("primaryColor", e.target.value)} /></Field>
                  <Field label="Popup Position">
                    <Select value={form.position} onChange={(e) => update("position", e.target.value)}>
                      {["bottom-right", "bottom-left", "top-right", "top-left", "center"].map((item) => <option key={item}>{item}</option>)}
                    </Select>
                  </Field>
                  <Field label="Button Text"><Input value={form.buttonText} onChange={(e) => update("buttonText", e.target.value)} /></Field>
                  <Field label="Popup Title"><Input value={form.popupTitle} onChange={(e) => update("popupTitle", e.target.value)} /></Field>
                  <Field label="Popup Description"><Textarea value={form.popupDescription} onChange={(e) => update("popupDescription", e.target.value)} /></Field>
                  <div className="flex items-center justify-between rounded-lg border border-slate-200 p-4 md:col-span-2">
                    <div>
                      <p className="font-medium text-slate-950">Show desktop floating button</p>
                      <p className="text-sm text-slate-500">Automatically add the “Give Feedback” button on desktop websites.</p>
                    </div>
                    <Switch checked={form.showDesktopButton} onCheckedChange={(value) => update("showDesktopButton", value)} />
                  </div>
                </div>
              ) : null}

              {activeTab === "Metadata" ? (
                <div className="grid gap-3 md:grid-cols-2">
                  {[
                    ["allowName", "Allow Name"],
                    ["allowUserId", "Allow User ID"],
                    ["allowExtraParam1", "Allow Extra Param 1"],
                    ["allowExtraParam2", "Allow Extra Param 2"]
                  ].map(([key, label]) => (
                    <div key={key} className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
                      <div><p className="font-medium">{label}</p><p className="text-sm text-slate-500">Accept this value from client pages.</p></div>
                      <Switch checked={form[key]} onCheckedChange={(value) => update(key, value)} />
                    </div>
                  ))}
                </div>
              ) : null}

              {activeTab === "Preview" ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2"><Badge>Floating preview</Badge><Badge variant="success">Mobile ready</Badge><Badge variant="secondary">Laptop preview</Badge></div>
                  <FeedbackPreview config={form} />
                  <Button onClick={submit} disabled={loading}>{loading ? "Creating..." : "Create Integration"}</Button>
                </div>
              ) : null}

              <div className="flex justify-between border-t border-slate-200 pt-5">
                <Button variant="outline" disabled={activeTab === tabs[0]} onClick={() => setActiveTab(tabs[Math.max(0, tabs.indexOf(activeTab) - 1)])}>Back</Button>
                {activeTab !== "Preview" ? (
                  <Button onClick={() => setActiveTab(tabs[Math.min(tabs.length - 1, tabs.indexOf(activeTab) + 1)])}>Next</Button>
                ) : null}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return <div className="space-y-2"><Label>{label}</Label>{children}</div>;
}
