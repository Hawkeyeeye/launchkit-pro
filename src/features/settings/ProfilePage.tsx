import { Avatar, Button, Card, CardContent, Field, Input } from "../../components/ui";
import { useAuth } from "../auth/AuthProvider";

export function ProfilePage() {
  const { currentUser } = useAuth();
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-semibold">Profile</h1><p className="mt-1 text-sm text-slate-500">Signed-in demo user and account preferences.</p></div>
      <Card>
        <CardContent className="space-y-5">
          <div className="flex items-center gap-3"><Avatar label={currentUser.avatar} /><div><p className="font-medium">{currentUser.name}</p><p className="text-sm text-slate-500">{currentUser.email}</p></div></div>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Name"><Input defaultValue={currentUser.name} /></Field><Field label="Email"><Input defaultValue={currentUser.email} /></Field></div>
          <Button>Save profile</Button>
        </CardContent>
      </Card>
    </div>
  );
}
