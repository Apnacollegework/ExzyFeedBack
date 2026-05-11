import { cn } from "@/lib/utils";

export function Switch({ checked, onCheckedChange, className, ...props }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange?.(!checked)}
      className={cn("relative h-6 w-11 rounded-full transition", checked ? "bg-indigo-600" : "bg-slate-300", className)}
      {...props}
    >
      <span className={cn("absolute top-1 h-4 w-4 rounded-full bg-white transition", checked ? "left-6" : "left-1")} />
    </button>
  );
}
