import "server-only";

import { eq, lt, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { adminLoginAttempts } from "@/db/schema";
import {
  ADMIN_LOGIN_LOCK_MS,
  ADMIN_LOGIN_MAX_ATTEMPTS,
  ADMIN_LOGIN_RECORD_TTL_MS,
  ADMIN_LOGIN_WINDOW_MS,
  getRetryAfterSeconds,
} from "@/lib/admin-login-policy";

export async function reserveAdminLoginAttempt(keyHash: string) {
  const db = getDb();
  const now = new Date();
  const windowCutoff = new Date(now.getTime() - ADMIN_LOGIN_WINDOW_MS);
  const lockUntil = new Date(now.getTime() + ADMIN_LOGIN_LOCK_MS);
  const expiresAt = new Date(now.getTime() + ADMIN_LOGIN_RECORD_TTL_MS);

  const [attempt] = await db
    .insert(adminLoginAttempts)
    .values({
      keyHash,
      attempts: 1,
      windowStartedAt: now,
      expiresAt,
    })
    .onConflictDoUpdate({
      target: adminLoginAttempts.keyHash,
      set: {
        attempts: sql`CASE
          WHEN ${adminLoginAttempts.blockedUntil} > ${now.getTime()}
            THEN ${adminLoginAttempts.attempts}
          WHEN ${adminLoginAttempts.windowStartedAt} <= ${windowCutoff.getTime()}
            THEN 1
          ELSE ${adminLoginAttempts.attempts} + 1
        END`,
        windowStartedAt: sql`CASE
          WHEN ${adminLoginAttempts.blockedUntil} > ${now.getTime()}
            THEN ${adminLoginAttempts.windowStartedAt}
          WHEN ${adminLoginAttempts.windowStartedAt} <= ${windowCutoff.getTime()}
            THEN ${now.getTime()}
          ELSE ${adminLoginAttempts.windowStartedAt}
        END`,
        blockedUntil: sql`CASE
          WHEN ${adminLoginAttempts.blockedUntil} > ${now.getTime()}
            THEN ${adminLoginAttempts.blockedUntil}
          WHEN ${adminLoginAttempts.windowStartedAt} <= ${windowCutoff.getTime()}
            THEN NULL
          WHEN ${adminLoginAttempts.attempts} + 1 >= ${ADMIN_LOGIN_MAX_ATTEMPTS}
            THEN ${lockUntil.getTime()}
          ELSE NULL
        END`,
        expiresAt,
      },
    })
    .returning({
      attempts: adminLoginAttempts.attempts,
      blockedUntil: adminLoginAttempts.blockedUntil,
    });

  if (!attempt) {
    throw new Error("Non è stato possibile registrare il tentativo di accesso.");
  }

  if (Math.random() < 0.01) {
    await db
      .delete(adminLoginAttempts)
      .where(lt(adminLoginAttempts.expiresAt, now));
  }

  const retryAfterSeconds = getRetryAfterSeconds(attempt.blockedUntil, now);
  return {
    allowed: retryAfterSeconds === 0,
    retryAfterSeconds,
    attempts: attempt.attempts,
  };
}

export async function clearAdminLoginAttempts(keyHash: string) {
  const db = getDb();
  await db
    .delete(adminLoginAttempts)
    .where(eq(adminLoginAttempts.keyHash, keyHash));
}
