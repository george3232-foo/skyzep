import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { validateSessionToken, getCookieName } from "@/lib/cms-auth";
import Sidebar from "@/components/admin/Sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get(getCookieName())?.value;

  if (!token || !validateSessionToken(token)) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen bg-navy-950">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-8">{children}</div>
      </main>
    </div>
  );
}
