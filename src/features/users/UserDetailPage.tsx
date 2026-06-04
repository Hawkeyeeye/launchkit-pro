import { useParams } from "react-router-dom";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "../../components/ui";
import { users } from "../../lib/demo-data";
import { formatCurrency } from "../../lib/utils";

export function UserDetailPage() {
  const { userId } = useParams();
  const user = users.find((item) => item.id === userId) ?? users[0];

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-semibold">{user.name}</h1><p className="mt-1 text-sm text-slate-500">{user.email}</p></div>
      <Card>
        <CardHeader><CardTitle>User detail</CardTitle></CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div><p className="text-xs text-slate-500">Company</p><p className="font-medium">{user.company}</p></div>
          <div><p className="text-xs text-slate-500">Role</p><Badge tone="violet">{user.role}</Badge></div>
          <div><p className="text-xs text-slate-500">Status</p><Badge tone={user.status === "active" ? "success" : "warning"}>{user.status}</Badge></div>
          <div><p className="text-xs text-slate-500">MRR</p><p className="font-medium">{formatCurrency(user.mrr)}</p></div>
        </CardContent>
      </Card>
    </div>
  );
}
