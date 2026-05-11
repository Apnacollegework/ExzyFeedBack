"use client";

import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function FeedbackPreview({ config }) {
  const color = config.primaryColor || "#4f46e5";
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Floating Button</CardTitle>
            <Badge>Desktop</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative h-56 rounded-lg border border-slate-200 bg-slate-50">
            {config.showDesktopButton ? (
              <button
                type="button"
                className="absolute bottom-4 right-4 rounded-full px-4 py-3 text-sm font-semibold text-white shadow-lg"
                style={{ backgroundColor: color }}
              >
                {config.buttonText || "Give Feedback"}
              </button>
            ) : (
              <div className="grid h-full place-items-center px-6 text-center text-sm text-slate-500">
                Desktop floating button is hidden. You can still open feedback with InitiateFeedback().
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Popup Preview</CardTitle>
            <Badge variant="success">Star Rating</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-lg">
            <h3 className="text-lg font-semibold text-slate-950">{config.popupTitle || "How was your experience?"}</h3>
            <p className="mt-1 text-sm text-slate-500">{config.popupDescription || "Share your feedback with us."}</p>
            <div className="mt-5 flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-7 w-7 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div className="mt-4 h-24 rounded-md border border-slate-200 bg-slate-50" />
            <Button className="mt-4 w-full" style={{ backgroundColor: color }}>Submit Feedback</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
