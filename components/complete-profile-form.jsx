"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CompleteProfileForm() {
  const phone = useSearchParams().get("phone") || "";
  const router = useRouter();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (!name.trim()) return toast.error("Name is required");
    setLoading(true);
    const response = await fetch("/api/profile/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone })
    });
    const result = await response.json();
    setLoading(false);
    if (!result.success) return toast.error(result.message || "Unable to complete profile");
    localStorage.setItem("ezyfeedback_user", JSON.stringify(result.user));
    toast.success("Profile created");
    router.push("/dashboard");
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Complete your profile</CardTitle>
        <CardDescription>Tell us your name before opening the dashboard.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Rahul Sharma" />
          </div>
          <div className="space-y-2">
            <Label>Phone number</Label>
            <Input value={phone} readOnly />
          </div>
          <Button className="w-full" disabled={loading}>{loading ? "Saving..." : "Go to dashboard"}</Button>
        </form>
      </CardContent>
    </Card>
  );
}
