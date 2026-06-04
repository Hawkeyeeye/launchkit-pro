import { BarChartCard, Card, CardContent, CardDescription, CardHeader, CardTitle, LineChartCard } from "../../components/ui";
import { revenue } from "../../lib/demo-data";

export function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-semibold">Analytics</h1><p className="mt-1 text-sm text-slate-500">Revenue, activation, churn, and account growth reports.</p></div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Active users</CardTitle><CardDescription>Monthly active account growth.</CardDescription></CardHeader>
          <CardContent className="h-80">
            <BarChartCard labels={revenue.map((point) => point.month)} values={revenue.map((point) => point.users)} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Churn trend</CardTitle><CardDescription>Track retention improvements over time.</CardDescription></CardHeader>
          <CardContent className="h-80">
            <LineChartCard labels={revenue.map((point) => point.month)} values={revenue.map((point) => point.churn)} color="#f59e0b" area={false} valuePrefix="percent" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
