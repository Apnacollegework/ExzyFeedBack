import { cn } from "@/lib/utils";

export function RadioGroup({ value, onValueChange, options, className }) {
  return (
    <div className={cn("grid gap-3 sm:grid-cols-2", className)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onValueChange(option.value)}
          className={cn(
            "rounded-lg border p-4 text-left transition",
            value === option.value ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-100" : "border-slate-200 bg-white hover:bg-slate-50"
          )}
        >
          <span className="block text-sm font-semibold text-slate-900">{option.label}</span>
          <span className="mt-1 block text-xs text-slate-500">{option.description}</span>
        </button>
      ))}
    </div>
  );
}
