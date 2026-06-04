import { Activity, Plus } from "lucide-react";
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, DonutChart, LineChartCard, StatCard, Table, Td, Th } from "../../components/ui";
import { activityLogs, metrics, planDistribution, revenue, users } from "../../lib/demo-data";
import { formatCurrency } from "../../lib/utils";

const pieColors = ["#2563eb", "#10b981", "#f59e0b"];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-normal text-slate-950 dark:text-white">Dashboard Overview</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Revenue, users, churn, and workspace activity for your SaaS.</p>
        </div>
        <Button icon={<Plus className="h-4 w-4" />}>Invite user</Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => <StatCard key={metric.label} {...metric} />)}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.5fr_.85fr]">
        <Card>
          <CardHeader>
            <CardTitle>Revenue growth</CardTitle>
            <CardDescription>Monthly revenue and active user trend.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <LineChartCard labels={revenue.map((point) => point.month)} values={revenue.map((point) => point.revenue)} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Plan distribution</CardTitle>
            <CardDescription>Starter, Pro, and Agency subscriptions.</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart items={planDistribution} colors={pieColors} centerLabel="12,940" />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_.85fr]">
        <Card>
          <CardHeader>
            <CardTitle>Recent users</CardTitle>
            <CardDescription>High-intent buyers see table patterns immediately.</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto p-0">
            <Table>
              <thead><tr><Th>User</Th><Th>Role</Th><Th>Status</Th><Th>Monthly revenue</Th></tr></thead>
              <tbody>
                {users.slice(0, 5).map((user) => (
                  <tr key={user.id}>
                    <Td><div><p className="font-medium text-slate-950 dark:text-white">{user.name}</p><p className="text-xs text-slate-500">{user.email}</p></div></Td>
                    <Td>{user.role}</Td>
                    <Td><Badge tone={user.status === "active" ? "success" : user.status === "invited" ? "info" : "danger"}>{user.status}</Badge></Td>
                    <Td>{formatCurrency(user.mrr)}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Activity</CardTitle>
            <CardDescription>Audit log pattern for SaaS admin workflows.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activityLogs.map((activity) => (
              <div key={activity.id} className="flex gap-3">
                <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-500 dark:bg-slate-900">
                  <Activity className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm text-slate-700 dark:text-slate-200"><span className="font-medium">{activity.actor}</span> {activity.action} {activity.target}</p>
                  <p className="text-xs text-slate-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
