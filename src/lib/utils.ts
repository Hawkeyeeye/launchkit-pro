import { clsx, type ClassValue } from "clsx";
import type { InvoiceStatus, SupabaseStatus, UserStatus } from "./types";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function getSupabaseStatus(env: Record<string, string | undefined>): SupabaseStatus {
  const hasUrl = Boolean(env.VITE_SUPABASE_URL);
  const hasKey = Boolean(env.VITE_SUPABASE_ANON_KEY);

  if (hasUrl && hasKey) {
    return {
      enabled: true,
      message: "Supabase connected: auth and data services can use live credentials."
    };
  }

  return {
    enabled: false,
    message: "Demo mode: add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to connect Supabase."
  };
}

export function statusClasses(status: UserStatus | InvoiceStatus) {
  const classes: Record<string, string> = {
    active: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-800",
    invited: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:ring-blue-800",
    suspended: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-950 dark:text-rose-300 dark:ring-rose-800",
    paid: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-800",
    open: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:ring-amber-800",
    failed: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-950 dark:text-rose-300 dark:ring-rose-800"
  };

  return classes[status];
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
