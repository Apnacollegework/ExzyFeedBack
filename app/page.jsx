import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, MessageSquareText, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function LandingPage() {
  return (
    <main className="ezy-page">
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-xl font-bold text-indigo-600">EzyFeedback</Link>
          <Button asChild><Link href="/login">Start Free <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-24">
        <div>
          <Badge>Feedback widget SaaS MVP</Badge>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-normal text-slate-950 sm:text-6xl">Collect website feedback in minutes.</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">Add a beautiful feedback popup to any website with one simple script.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="default"><Link href="/login">Start Free <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild variant="outline"><Link href="/setup">View Builder</Link></Button>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-lg bg-slate-50 p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-950">How was your experience?</p>
                <p className="text-xs text-slate-500">Share your feedback with us.</p>
              </div>
              <Badge variant="success">Live</Badge>
            </div>
            <div className="flex gap-1 text-2xl text-amber-400">★★★★★</div>
            <div className="mt-4 h-24 rounded-md border border-slate-200 bg-white" />
            <Button className="mt-4 w-full">Submit Feedback</Button>
          </div>
        </div>
      </section>

      <Separator />
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        {[
          ["Create", "Build a branded star-rating popup in a guided wizard.", Sparkles],
          ["Install", "Copy one script and call InitiateFeedback() anywhere.", Code2],
          ["Measure", "Track ratings, comments, pages, devices, and metadata.", MessageSquareText]
        ].map(([title, text, Icon]) => (
          <Card key={title}>
            <CardHeader>
              <Icon className="h-6 w-6 text-indigo-600" />
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-500">{text}</CardContent>
          </Card>
        ))}
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-4">
            {["Login with phone", "Customize popup", "Copy script", "Review feedback"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg border border-slate-200 p-4">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-xl bg-indigo-600 p-8 text-white">
            <h2 className="text-2xl font-semibold">Ready to listen to your visitors?</h2>
            <p className="mt-2 text-indigo-100">Launch a feedback popup for your website today.</p>
            <Button asChild className="mt-6 bg-white text-indigo-700 hover:bg-indigo-50"><Link href="/login">Start Free</Link></Button>
          </div>
        </div>
      </section>
    </main>
  );
}
