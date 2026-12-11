
import { compare } from "bcryptjs";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { admins } from "@/db/schema";

if (typeof window !== "undefined") {
  throw new Error("authenticateAdmin è disponibile solo sul server.");
}

export async function authenticateAdmin(email: string, password: string) {
  const db = getDb();
  const normalizedEmail = email.trim().toLowerCase();
  const configuredAdminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

  if (!configuredAdminEmail || normalizedEmail !== configuredAdminEmail) {
    return null;
  }

  const [admin] = await db
    .select({
      id: admins.id,
      name: admins.name,
      email: admins.email,
      passwordHash: admins.passwordHash,
      role: admins.role,
    })
    .from(admins)
    .where(eq(admins.email, normalizedEmail))
    .limit(1);

  if (!admin || admin.role !== "admin") {
    return null;
  }

  const passwordMatches = await compare(password, admin.passwordHash);

  if (!passwordMatches) {
    return null;
  }

  return {
    id: admin.id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
  };
}
