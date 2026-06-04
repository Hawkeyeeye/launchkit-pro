import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export function Drawer({
  open,
  children,
  className
}: {
  open: boolean;
  children: ReactNode;
  className?: string;
}) {
  if (!open) return null;

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 w-72 transform border-r border-slate-200 bg-white shadow-xl transition lg:hidden dark:border-slate-800 dark:bg-slate-950",
        "translate-x-0",
        className
      )}
    >
      {children}
    </aside>
  );
}
