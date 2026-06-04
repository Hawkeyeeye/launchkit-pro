import { ArrowRight, BarChart3, LockKeyhole, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Field, Input } from "../../components/ui";
import { useAuth } from "./AuthProvider";

export function LoginPage() {
  const { loginDemo } = useAuth();
  const navigate = useNavigate();

  function handleDemoLogin() {
    loginDemo();
    navigate("/dashboard");
  }

  return (
    <main className="grid min-h-screen bg-slate-50 text-slate-950 lg:grid-cols-[1.05fr_.95fr] dark:bg-slate-950 dark:text-white">
      <section className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white">
              <BarChart3 className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold">SaaS Admin</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">React + Supabase template</p>
            </div>
          </div>
          <h1 className="text-3xl font-semibold tracking-normal">Launch your admin panel faster</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
            Demo auth, roles, users, analytics, billing UI, dark mode, and 54 reusable components in one sellable template.
          </p>
          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-4">
              <Field label="Email">
                <Input defaultValue="demo@saasadmin.dev" type="email" />
              </Field>
              <Field label="Password">
                <Input defaultValue="demo1234" type="password" />
              </Field>
              <Button className="w-full" onClick={handleDemoLogin} icon={<ArrowRight className="h-4 w-4" />}>
                Use demo workspace
              </Button>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <Link to="/forgot-password" className="hover:text-brand-600">Forgot password?</Link>
              <Link to="/register" className="hover:text-brand-600">Create account</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="hidden border-l border-slate-200 bg-white p-10 lg:flex lg:flex-col lg:justify-center dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto w-full max-w-lg rounded-lg border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
              <ShieldCheck className="h-5 w-5 text-brand-600" />
              <p className="mt-4 text-2xl font-semibold">$42.8k</p>
              <p className="text-sm text-slate-500">MRR tracked</p>
            </div>
            <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
              <LockKeyhole className="h-5 w-5 text-emerald-600" />
              <p className="mt-4 text-2xl font-semibold">4 roles</p>
              <p className="text-sm text-slate-500">RBAC included</p>
            </div>
          </div>
          <div className="mt-3 rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900">
            <div className="h-44 rounded-md bg-gradient-to-br from-blue-50 via-white to-emerald-50 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800" />
          </div>
        </div>
      </section>
    </main>
  );
}
