
import { compare } from "bcryptjs";
import { eq } from "drizzle-orm";
import type { AppDatabase } from "@/db";
import { admins } from "@/db/schema";

export async function authenticateAdmin(
  db: AppDatabase,
  configuredAdminEmail: string | undefined,
  email: string,
  password: string,
) {
  const normalizedEmail = email.trim().toLowerCase();
  const allowedEmail = configuredAdminEmail?.trim().toLowerCase();

  if (!allowedEmail || normalizedEmail !== allowedEmail) {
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
