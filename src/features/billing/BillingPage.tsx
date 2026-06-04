import { CreditCard } from "lucide-react";
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Progress, Table, Td, Th } from "../../components/ui";
import { invoices, usage } from "../../lib/demo-data";
import { formatCurrency, formatNumber } from "../../lib/utils";

export function BillingPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><h1 className="text-2xl font-semibold">Billing</h1><p className="mt-1 text-sm text-slate-500">Subscription, invoice, and usage UI ready for Stripe wiring.</p></div>
        <Button>Upgrade plan</Button>
      </div>
      <div className="grid gap-6 xl:grid-cols-[.8fr_1.2fr]">
        <Card>
          <CardHeader><CardTitle>Agency plan</CardTitle><CardDescription>Active subscription for production SaaS teams.</CardDescription></CardHeader>
          <CardContent className="space-y-5">
            <div className="rounded-lg bg-slate-900 p-5 text-white">
              <CreditCard className="h-5 w-5" />
              <p className="mt-8 text-sm text-slate-300">Visa ending 4242</p>
              <p className="text-lg font-semibold">Maya Chen</p>
            </div>
            {usage.map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex justify-between text-sm"><span>{item.name}</span><span>{formatNumber(item.value)} / {formatNumber(item.limit)}</span></div>
                <Progress value={item.value} max={item.limit} />
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Invoice history</CardTitle><CardDescription>Billing table with status patterns.</CardDescription></CardHeader>
          <CardContent className="overflow-x-auto p-0">
            <Table>
              <thead><tr><Th>Invoice</Th><Th>Customer</Th><Th>Plan</Th><Th>Status</Th><Th>Date</Th><Th>Amount</Th></tr></thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id}>
                    <Td className="font-medium">{invoice.id}</Td>
                    <Td>{invoice.customer}</Td>
                    <Td>{invoice.plan}</Td>
                    <Td><Badge tone={invoice.status === "paid" ? "success" : invoice.status === "open" ? "warning" : "danger"}>{invoice.status}</Badge></Td>
                    <Td>{invoice.date}</Td>
                    <Td>{formatCurrency(invoice.amount)}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
