import { useEffect, useState, type ReactNode } from "react";
import { MobileNav } from "./MobileNav";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-950">
        <Sidebar />
      </aside>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="min-w-0 lg:pl-72">
        <Topbar darkMode={darkMode} setDarkMode={setDarkMode} onMenu={() => setMobileOpen(true)} />
        <main className="mx-auto min-w-0 max-w-7xl overflow-x-hidden p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
