import "./load-env";
import { randomUUID } from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { hash } from "bcryptjs";

const execFileAsync = promisify(execFile);

async function main() {
  const name = process.env.ADMIN_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const isLocal = process.argv.includes("--local");
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;

  if (!name || !email || !password) {
    throw new Error(
      "Imposta ADMIN_NAME, ADMIN_EMAIL e ADMIN_PASSWORD in .dev.vars.",
    );
  }
  if (!isLocal && (!accountId || !databaseId || !apiToken)) {
    throw new Error(
      "Per il seed remoto imposta CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_D1_DATABASE_ID e CLOUDFLARE_API_TOKEN in .dev.vars.",
    );
  }
  if (password.length < 12) {
    throw new Error("La password admin deve contenere almeno 12 caratteri.");
  }

  const passwordHash = await hash(password, 12);
  const now = Date.now();
  const values = [randomUUID(), name, email, passwordHash, now, now];
  const statement =
    "INSERT INTO admins (id, name, email, password_hash, role, created_at, updated_at) VALUES (?, ?, ?, ?, 'admin', ?, ?)";

  if (isLocal) {
    const sql = `INSERT INTO admins (id, name, email, password_hash, role, created_at, updated_at) VALUES (${values.slice(0, 4).map(quoteSql).join(", ")}, 'admin', ${now}, ${now})`;
    await execFileAsync("npx", [
      "wrangler",
      "d1",
      "execute",
      "studio-casale",
      "--local",
      "--command",
      sql,
    ]);
  } else {
    const endpoint = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId!)}/d1/database/${encodeURIComponent(databaseId!)}/query`;
    await query(endpoint, apiToken!, statement, values);
  }
  console.info(`Admin creato: ${email}`);
}

function quoteSql(value: string | number) {
  return typeof value === "number"
    ? String(value)
    : `'${value.replaceAll("'", "''")}'`;
}

async function query(
  endpoint: string,
  apiToken: string,
  sql: string,
  params: unknown[],
) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ sql, params }),
  });
  const result = (await response.json()) as {
    success: boolean;
    errors?: Array<{ message: string }>;
    result?: Array<{ results?: Array<Record<string, unknown>> }>;
  };
  if (!response.ok || !result.success) {
    throw new Error(
      result.errors?.map(({ message }) => message).join("; ") ||
        `Cloudflare D1 API error (${response.status}).`,
    );
  }
  return result.result?.[0]?.results ?? [];
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Errore durante il seed admin.");
  process.exitCode = 1;
});
