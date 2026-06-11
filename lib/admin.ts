import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  return session?.user ?? null;
}

export async function isAdmin(): Promise<boolean> {
  const user = await getCurrentUser();
  return (user as any)?.role === "ADMIN";
}

export async function requireAdmin() {
  const ok = await isAdmin();
  if (!ok) throw new Error("Unauthorized");
}
