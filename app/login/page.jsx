"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function login(event) {
    event.preventDefault();
    if (mode === "signup" && !name.trim()) return toast.error("Name is required");
    if (!email) return toast.error("Email is required");
    if (!password) return toast.error("Password is required");
    setLoading(true);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });
    const result = await response.json();
    setLoading(false);
    if (!result.success) return toast.error(result.message || "Unable to login");
    localStorage.setItem("ezyfeedback_user", JSON.stringify(result.user));
    toast.success(result.isNewUser ? "Account created" : "Welcome back");
    router.push(result.user?.role === "superadmin" ? "/admin" : "/dashboard");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-indigo-600">EzyFeedback</CardTitle>
          <CardDescription>{mode === "login" ? "Login with your email and password." : "Create an account with name, email, and password."}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-5 grid grid-cols-2 rounded-md border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`h-10 rounded-sm text-sm font-medium transition-colors ${mode === "login" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-950"}`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`h-10 rounded-sm text-sm font-medium transition-colors ${mode === "signup" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-950"}`}
            >
              Create Account
            </button>
          </div>
          <form onSubmit={login} className="space-y-4">
            {mode === "signup" ? (
              <div className="space-y-2">
                <Label>Name</Label>
                <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" autoComplete="name" />
              </div>
            ) : null}
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" type="email" autoComplete="email" />
            </div>
            <div className="space-y-2">
              <Label>Password</Label>
              <Input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Minimum 6 characters" type="password" autoComplete="current-password" />
            </div>
            <Button className="w-full" disabled={loading}>{loading ? "Checking..." : mode === "login" ? "Login" : "Create Account"}</Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
