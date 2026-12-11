import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { hash } from "bcryptjs";
import "./load-env";

async function main() {
  const mode = process.argv[2];
  if (mode !== "--local" && mode !== "--remote") {
    throw new Error("Specifica --local oppure --remote.");
  }

  const name = process.env.ADMIN_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!name || !email || !password) {
    throw new Error(
      "Imposta ADMIN_NAME, ADMIN_EMAIL e ADMIN_PASSWORD in .dev.vars o .env.local.",
    );
  }
  if (password.length < 12) {
    throw new Error("La password admin deve contenere almeno 12 caratteri.");
  }

  const passwordHash = await hash(password, 12);
  const now = Date.now();
  const sql = `INSERT INTO admins (id, name, email, password_hash, role, created_at, updated_at) VALUES (${quote(randomUUID())}, ${quote(name)}, ${quote(email)}, ${quote(passwordHash)}, 'admin', ${now}, ${now});`;

  execFileSync(
    "npx",
    ["wrangler", "d1", "execute", "studio-casale", mode, "--command", sql],
    { stdio: "inherit" },
  );
  console.info(`Admin creato: ${email}`);
}

function quote(value: string) {
  return `'${value.replaceAll("'", "''")}'`;
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Errore durante il seed admin.");
  process.exitCode = 1;
});
