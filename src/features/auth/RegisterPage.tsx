import { Link } from "react-router-dom";
import { Button, Field, Input } from "../../components/ui";

export function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6 dark:bg-slate-950">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-semibold text-slate-950 dark:text-white">Create account</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Starter screen included for buyer customization.</p>
        <div className="mt-6 space-y-4">
          <Field label="Name"><Input placeholder="Maya Chen" /></Field>
          <Field label="Email"><Input placeholder="you@company.com" /></Field>
          <Field label="Password"><Input type="password" placeholder="Minimum 8 characters" /></Field>
          <Button className="w-full">Create workspace</Button>
        </div>
        <Link to="/login" className="mt-4 block text-center text-sm text-brand-600">Back to login</Link>
      </section>
    </main>
  );
}
