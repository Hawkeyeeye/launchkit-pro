import { cn } from "../../lib/utils";

export function Progress({ value, max, className }: { value: number; max: number; className?: string }) {
  const percent = Math.min(100, Math.round((value / max) * 100));

  return (
    <div className={cn("h-2 rounded-full bg-slate-100 dark:bg-slate-800", className)}>
      <div className="h-full rounded-full bg-brand-600" style={{ width: `${percent}%` }} />
    </div>
  );
}
