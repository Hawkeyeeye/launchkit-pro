import { Link } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { Avatar, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Table, Td, Th } from "../../components/ui";
import { users } from "../../lib/demo-data";
import { formatCurrency } from "../../lib/utils";

export function UsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><h1 className="text-2xl font-semibold">Users</h1><p className="mt-1 text-sm text-slate-500">Manage customers, admins, and client stakeholders.</p></div>
        <Button icon={<Plus className="h-4 w-4" />}>Invite user</Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>User management</CardTitle>
          <CardDescription>Search, status, role, and revenue cells included.</CardDescription>
          <div className="relative mt-4 max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input className="pl-9" placeholder="Search users..." />
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <Table>
            <thead><tr><Th>User</Th><Th>Company</Th><Th>Role</Th><Th>Status</Th><Th>Last seen</Th><Th>MRR</Th></tr></thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <Td><Link to={`/users/${user.id}`} className="flex items-center gap-3"><Avatar label={user.avatar} /><span><span className="block font-medium text-slate-950 dark:text-white">{user.name}</span><span className="text-xs text-slate-500">{user.email}</span></span></Link></Td>
                  <Td>{user.company}</Td>
                  <Td><Badge tone="violet">{user.role}</Badge></Td>
                  <Td><Badge tone={user.status === "active" ? "success" : user.status === "invited" ? "info" : "danger"}>{user.status}</Badge></Td>
                  <Td>{user.lastSeen}</Td>
                  <Td>{formatCurrency(user.mrr)}</Td>
                </tr>
              ))}
            </tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
