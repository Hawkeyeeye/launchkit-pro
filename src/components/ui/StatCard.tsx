import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metric } from "../../lib/types";
import { cn } from "../../lib/utils";
import { Card, CardContent } from "./Card";

const accents: Record<Metric["accent"], string> = {
  blue: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  green: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  amber: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  violet: "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
};

export function StatCard({ label, value, change, trend, accent }: Metric) {
  const TrendIcon = trend === "up" ? ArrowUpRight : trend === "down" ? ArrowDownRight : ArrowRight;
  const trendClass = trend === "up" ? "text-emerald-600" : trend === "down" ? "text-rose-600" : "text-slate-500";

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <span className={cn("rounded-md p-1.5", accents[accent])}>
            <TrendIcon className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-4 flex items-end justify-between gap-3">
          <p className="text-2xl font-semibold text-slate-950 dark:text-white">{value}</p>
          <p className={cn("text-sm font-medium", trendClass)}>{change}</p>
        </div>
      </CardContent>
    </Card>
  );
}
