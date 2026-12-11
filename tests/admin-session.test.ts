import assert from "node:assert/strict";
import test from "node:test";
import {
  createAdminSession,
  requireAuthSecret,
  verifyAdminSession,
} from "../src/lib/admin-session";

const user = {
  id: "admin-id",
  email: "admin@example.com",
  name: "Admin",
  role: "admin" as const,
};

test("requires a non-empty, sufficiently long session secret", () => {
  assert.throws(() => requireAuthSecret(undefined), /AUTH_SECRET/);
  assert.throws(() => requireAuthSecret("short"), /32 byte/);
  assert.equal(requireAuthSecret("a".repeat(32)), "a".repeat(32));
});

test("verifies signed admin sessions and rejects modified or expired tokens", async () => {
  const token = await createAdminSession(user, "test-secret", 1_000);

  assert.deepEqual(await verifyAdminSession(token, "test-secret", 1_001), {
    ...user,
    expiresAt: 1_000 + 7 * 24 * 60 * 60 * 1000,
  });
  assert.equal(await verifyAdminSession(`${token}x`, "test-secret", 1_001), null);
  assert.equal(await verifyAdminSession(token, "other-secret", 1_001), null);
  assert.equal(await verifyAdminSession(token, "test-secret", 1_000 + 7 * 24 * 60 * 60 * 1000), null);
});
