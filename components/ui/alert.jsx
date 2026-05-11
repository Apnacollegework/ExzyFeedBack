import { cn } from "@/lib/utils";

export function Alert({ className, ...props }) {
  return <div className={cn("rounded-md border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-900", className)} {...props} />;
}
