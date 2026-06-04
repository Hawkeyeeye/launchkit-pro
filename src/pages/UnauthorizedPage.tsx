import { Link } from "react-router-dom";
import { Card, CardContent } from "../components/ui";

export function UnauthorizedPage() {
  return (
    <Card>
      <CardContent className="text-center">
        <h1 className="text-2xl font-semibold">Unauthorized</h1>
        <p className="mt-2 text-sm text-slate-500">This route demonstrates role-protected screens.</p>
        <Link className="mt-5 inline-flex rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white" to="/dashboard">
          Back to dashboard
        </Link>
      </CardContent>
    </Card>
  );
}
