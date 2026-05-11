import { cn } from "@/lib/utils";

export function TabList({ tabs, active, onChange }) {
  return (
    <div className="flex overflow-x-auto rounded-lg border border-slate-200 bg-white p-1">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={cn(
            "min-w-fit rounded-md px-4 py-2 text-sm font-medium transition",
            active === tab ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
