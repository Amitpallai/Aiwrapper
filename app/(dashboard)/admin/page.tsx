import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      <p>Manage users, models, pricing, subscriptions, and revenue analytics.</p>
    </main>
  );
}
