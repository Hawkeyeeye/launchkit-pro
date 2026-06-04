import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Field, Input, Select, Switch, Tabs, Textarea } from "../../components/ui";

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-semibold">Settings</h1><p className="mt-1 text-sm text-slate-500">Workspace, security, billing defaults, and notifications.</p></div>
      <Card>
        <CardContent>
          <Tabs
            tabs={[
              {
                id: "workspace",
                label: "Workspace",
                content: (
                  <div className="grid gap-4 lg:grid-cols-2">
                    <Field label="Workspace name"><Input defaultValue="Northstar AI" /></Field>
                    <Field label="Default role"><Select defaultValue="Member"><option>Member</option><option>Viewer</option></Select></Field>
                    <Field label="Workspace description"><Textarea defaultValue="AI SaaS workspace for customer analytics." /></Field>
                    <div className="flex items-center justify-between rounded-lg border border-slate-200 p-4 dark:border-slate-800"><div><p className="font-medium">Email notifications</p><p className="text-sm text-slate-500">Send billing and role updates.</p></div><Switch checked label="Email notifications" onChange={() => undefined} /></div>
                  </div>
                )
              },
              {
                id: "security",
                label: "Security",
                content: <Card><CardHeader><CardTitle>Security defaults</CardTitle><CardDescription>MFA prompts, session timeout, and invite expiry placeholders for buyer wiring.</CardDescription></CardHeader><CardContent><Button>Save security settings</Button></CardContent></Card>
              }
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
}
