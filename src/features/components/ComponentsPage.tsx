import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, EmptyState, Progress, Skeleton, Tabs } from "../../components/ui";
import { componentInventory } from "../../lib/demo-data";

export function ComponentsPage() {
  const categories = Array.from(new Set(componentInventory.map((component) => component.category)));

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-semibold">Components</h1><p className="mt-1 text-sm text-slate-500">54 reusable components grouped for Gumroad screenshots and buyer scanning.</p></div>
      <Card>
        <CardHeader><CardTitle>54 reusable components</CardTitle><CardDescription>Core controls, dashboard widgets, tables, forms, billing, users, and feedback states.</CardDescription></CardHeader>
        <CardContent>
          <Tabs
            tabs={[
              {
                id: "inventory",
                label: "Inventory",
                content: (
                  <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {componentInventory.map((component) => (
                      <div key={component.name} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                        <Badge tone="neutral">{component.category}</Badge>
                        <h3 className="mt-3 text-sm font-semibold">{component.name}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-500">{component.description}</p>
                      </div>
                    ))}
                  </div>
                )
              },
              {
                id: "preview",
                label: "Preview",
                content: (
                  <div className="grid gap-4 lg:grid-cols-3">
                    <Card><CardContent><Button>Primary action</Button><div className="mt-3 flex gap-2"><Badge tone="success">active</Badge><Badge tone="warning">open</Badge></div></CardContent></Card>
                    <Card><CardContent><p className="mb-2 text-sm font-medium">Usage meter</p><Progress value={68} max={100} /><Skeleton className="mt-4 h-12" /></CardContent></Card>
                    <EmptyState title="No invoices selected" description="Use this state for tables, filters, and first-run onboarding." />
                  </div>
                )
              }
            ]}
          />
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((category) => <Badge key={category} tone="info">{category}</Badge>)}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
