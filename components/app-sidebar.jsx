"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, MessageSquareText, Plug, PlusCircle, Settings, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, match: ["/dashboard"] },
  { href: "/setup", label: "Create Integration", icon: PlusCircle, match: ["/setup"] },
  { href: "/feedbacks", label: "Feedbacks", icon: MessageSquareText, match: ["/feedbacks"] },
  { href: "/integrations", label: "Integrations", icon: Plug, match: ["/integrations"] },
  { href: "/dashboard", label: "Settings", icon: Settings, match: [] }
];

const adminItems = [
  { href: "/admin", label: "Master Dashboard", icon: Shield, match: ["/admin"] }
];

export function AppSidebar({ mobile = false, onNavigate }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const visibleItems = user?.role === "superadmin" ? [...adminItems, ...items] : items;

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("ezyfeedback_user") || "null"));
  }, []);

  function logout() {
    localStorage.removeItem("ezyfeedback_user");
    router.push("/login");
  }

  return (
    <aside className={cn("flex h-full flex-col border-slate-200 bg-white", mobile ? "" : "hidden w-60 shrink-0 border-r lg:flex")}>
      <div className="border-b border-slate-200 px-5 py-6">
        <Link href="/" className="block text-xl font-bold leading-none text-indigo-600">EzyFeedback</Link>
        <p className="mt-1 text-xs text-slate-500">Feedback widgets made simple</p>
      </div>
      <nav className="flex-1 space-y-1.5 p-3">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const active = item.match.some((match) => pathname === match || pathname.startsWith(`${match}/`));
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors",
                active ? "bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-100" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              )}
            >
              <Icon className={cn("h-4 w-4 shrink-0", active ? "text-indigo-600" : "text-slate-500 group-hover:text-slate-700")} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-slate-200 p-3">
        <Button variant="ghost" className="h-11 w-full justify-start px-3" onClick={logout}>
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </aside>
  );
}
