import { Check, Minus } from "lucide-react";
import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, Table, Td, Th } from "../../components/ui";
import { permissions, roles } from "../../lib/demo-data";

export function RolesPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-semibold">Roles and Permissions</h1><p className="mt-1 text-sm text-slate-500">Owner, admin, member, and viewer RBAC patterns.</p></div>
      <div className="grid gap-4 lg:grid-cols-4">
        {roles.map((role) => (
          <Card key={role.name}>
            <CardContent>
              <Badge tone={role.name === "Owner" ? "info" : "neutral"}>{role.name}</Badge>
              <p className="mt-3 text-lg font-semibold">{role.seats} seats</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">{role.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader><CardTitle>Permission matrix</CardTitle><CardDescription>Copy-ready table for SaaS role management.</CardDescription></CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <Table>
            <thead><tr><Th>Permission</Th>{roles.map((role) => <Th key={role.name}>{role.name}</Th>)}</tr></thead>
            <tbody>
              {permissions.map((permission) => (
                <tr key={permission}>
                  <Td className="font-medium">{permission}</Td>
                  {roles.map((role) => (
                    <Td key={role.name}>{role.permissions.includes(permission) ? <Check className="h-4 w-4 text-emerald-600" /> : <Minus className="h-4 w-4 text-slate-300" />}</Td>
                  ))}
                </tr>
              ))}
            </tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
