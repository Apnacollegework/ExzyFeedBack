"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, PlusCircle } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";

export function DashboardHeader({ title, description, showAction = true }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Button variant="outline" size="icon" className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu className="h-4 w-4" />
          </Button>
          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold text-slate-950 sm:text-xl">{title}</h1>
            {description ? <p className="truncate text-sm text-slate-500">{description}</p> : null}
          </div>
        </div>
        {showAction ? (
          <Button asChild className="hidden shrink-0 px-4 sm:inline-flex">
            <Link href="/setup"><PlusCircle className="h-4 w-4" /> New Integration</Link>
          </Button>
        ) : null}
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button className="absolute inset-0 bg-slate-950/40" onClick={() => setOpen(false)} aria-label="Close menu" />
          <div className="relative h-full w-72 max-w-[86vw] shadow-xl">
            <AppSidebar mobile onNavigate={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
    </header>
  );
}
