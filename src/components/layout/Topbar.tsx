import { Bell, LogOut, Menu, Moon, Search, Sun } from "lucide-react";
import { Link } from "react-router-dom";
import { Avatar, Button, Input, Switch } from "../ui";
import { useAuth } from "../../features/auth/AuthProvider";

export function Topbar({
  darkMode,
  setDarkMode,
  onMenu
}: {
  darkMode: boolean;
  setDarkMode: (checked: boolean) => void;
  onMenu: () => void;
}) {
  const { currentUser, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 flex h-16 min-w-0 items-center gap-3 overflow-x-hidden border-b border-slate-200 bg-white/95 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <Button variant="ghost" className="h-9 w-9 p-0 lg:hidden" onClick={onMenu} aria-label="Open navigation">
        <Menu className="h-5 w-5" />
      </Button>
      <div className="relative hidden w-full max-w-md md:block">
        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <Input className="pl-9" placeholder="Search users, invoices, roles..." />
      </div>
      <div className="ml-auto flex min-w-0 items-center gap-2">
        <Button variant="ghost" className="h-9 w-9 p-0" aria-label="Notifications">
          <Bell className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-2 rounded-md border border-slate-200 px-2 py-1 dark:border-slate-800">
          {darkMode ? <Moon className="h-4 w-4 text-slate-500" /> : <Sun className="h-4 w-4 text-slate-500" />}
          <Switch checked={darkMode} onChange={setDarkMode} label="Toggle dark mode" />
        </div>
        <Link to="/profile" className="hidden items-center gap-2 rounded-md px-2 py-1 hover:bg-slate-100 sm:flex dark:hover:bg-slate-900">
          <Avatar label={currentUser.avatar} />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{currentUser.role}</span>
        </Link>
        <Button variant="ghost" className="h-9 w-9 p-0" onClick={logout} aria-label="Log out">
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
