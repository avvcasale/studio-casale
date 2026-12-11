export const ADMIN_SESSION_COOKIE = "admin_session";
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 24 * 7;

export type AdminSession = {
  id: string;
  email: string;
  name: string;
  role: "admin";
  expiresAt: number;
};

export function requireAuthSecret(secret: string | undefined) {
  if (!secret) throw new Error("AUTH_SECRET non è impostata nell'ambiente.");
  if (new TextEncoder().encode(secret).length < 32) {
    throw new Error("AUTH_SECRET deve contenere almeno 32 byte.");
  }
  return secret;
}

export async function createAdminSession(
  user: Omit<AdminSession, "expiresAt">,
  secret: string,
  now = Date.now(),
) {
  const session: AdminSession = {
    ...user,
    expiresAt: now + ADMIN_SESSION_MAX_AGE * 1000,
  };
  const payload = encodeBase64Url(new TextEncoder().encode(JSON.stringify(session)));
  const signature = await sign(payload, secret);
  return `${payload}.${signature}`;
}

export async function verifyAdminSession(
  token: string | undefined,
  secret: string | undefined,
  now = Date.now(),
): Promise<AdminSession | null> {
  if (!token || !secret) return null;
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra !== undefined) return null;

  try {
    const key = await importHmacKey(secret, ["verify"]);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      decodeBase64Url(signature),
      new TextEncoder().encode(payload),
    );
    if (!valid) return null;

    const session = JSON.parse(
      new TextDecoder().decode(decodeBase64Url(payload)),
    ) as Partial<AdminSession>;
    if (
      typeof session.id !== "string" ||
      typeof session.email !== "string" ||
      typeof session.name !== "string" ||
      session.role !== "admin" ||
      typeof session.expiresAt !== "number" ||
      session.expiresAt <= now
    ) {
      return null;
    }

    return session as AdminSession;
  } catch {
    return null;
  }
}

async function sign(value: string, secret: string) {
  const key = await importHmacKey(secret, ["sign"]);
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(value),
  );
  return encodeBase64Url(new Uint8Array(signature));
}

function importHmacKey(secret: string, usages: KeyUsage[]) {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    usages,
  );
}

function encodeBase64Url(bytes: Uint8Array) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

function decodeBase64Url(value: string) {
  const base64 = value.replaceAll("-", "+").replaceAll("_", "/");
  return Uint8Array.from(atob(base64), (character) => character.charCodeAt(0));
}
