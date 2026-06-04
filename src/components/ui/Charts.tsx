import { cn, formatCurrency, formatNumber } from "../../lib/utils";

function points(values: number[], width: number, height: number, padding = 12) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  return values
    .map((value, index) => {
      const x = padding + (index / Math.max(values.length - 1, 1)) * (width - padding * 2);
      const y = height - padding - ((value - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");
}

export function LineChartCard({
  labels,
  values,
  color = "#2563eb",
  area = true,
  valuePrefix = "currency"
}: {
  labels: string[];
  values: number[];
  color?: string;
  area?: boolean;
  valuePrefix?: "currency" | "number" | "percent";
}) {
  const width = 720;
  const height = 280;
  const linePoints = points(values, width, height, 26);
  const areaPoints = `26,254 ${linePoints} ${width - 26},254`;
  const lastPoint = linePoints.split(" ")[values.length - 1];
  const lastY = lastPoint.split(",")[1];
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const max = Math.max(...values);

  return (
    <svg className="h-full min-h-64 w-full overflow-visible" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Line chart">
      {ticks.map((tick) => (
        <g key={tick}>
          <line x1="26" x2={width - 26} y1={254 - tick * 220} y2={254 - tick * 220} stroke="#e2e8f0" strokeDasharray="4 4" />
          <text x="0" y={258 - tick * 220} className="fill-slate-500 text-[11px]">
            {valuePrefix === "currency" ? `$${Math.round((max * tick) / 1000)}k` : valuePrefix === "percent" ? `${(max * tick).toFixed(1)}%` : formatNumber(Math.round(max * tick))}
          </text>
        </g>
      ))}
      {area ? <polygon points={areaPoints} fill={color} opacity="0.12" /> : null}
      <polyline points={linePoints} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {labels.map((label, index) => (
        <text key={label} x={26 + (index / Math.max(labels.length - 1, 1)) * (width - 52)} y="276" textAnchor="middle" className="fill-slate-500 text-[12px]">
          {label}
        </text>
      ))}
      <circle cx={width - 26} cy={lastY} r="5" fill={color} />
    </svg>
  );
}

export function BarChartCard({ labels, values, color = "#2563eb" }: { labels: string[]; values: number[]; color?: string }) {
  const max = Math.max(...values);

  return (
    <div className="flex h-full min-h-64 items-end gap-3 px-2 pt-6">
      {values.map((value, index) => (
        <div key={labels[index]} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex h-52 w-full items-end rounded-md bg-slate-50 dark:bg-slate-900">
            <div
              className="w-full rounded-md"
              style={{ height: `${Math.max(8, (value / max) * 100)}%`, backgroundColor: color }}
              title={formatNumber(value)}
            />
          </div>
          <span className="text-xs text-slate-500">{labels[index]}</span>
        </div>
      ))}
    </div>
  );
}

export function DonutChart({
  items,
  colors,
  centerLabel,
  className
}: {
  items: { name: string; value: number }[];
  colors: string[];
  centerLabel: string;
  className?: string;
}) {
  let cursor = 0;
  const total = items.reduce((sum, item) => sum + item.value, 0);
  const gradient = items
    .map((item, index) => {
      const start = cursor;
      const end = cursor + (item.value / total) * 100;
      cursor = end;
      return `${colors[index]} ${start}% ${end}%`;
    })
    .join(", ");

  return (
    <div className={cn("grid gap-5 sm:grid-cols-[180px_1fr] sm:items-center", className)}>
      <div className="relative mx-auto h-44 w-44 rounded-full" style={{ background: `conic-gradient(${gradient})` }}>
        <div className="absolute inset-9 flex flex-col items-center justify-center rounded-full bg-white text-center shadow-inner dark:bg-slate-950">
          <span className="text-xl font-semibold text-slate-950 dark:text-white">{centerLabel}</span>
          <span className="text-xs text-slate-500">Total users</span>
        </div>
      </div>
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={item.name} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colors[index] }} />
              {item.name}
            </span>
            <span className="font-medium text-slate-950 dark:text-white">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
