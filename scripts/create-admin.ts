import "./load-env";

async function main() {
  const [{ hash }, { eq }, { db }, { admins }] = await Promise.all([
    import("bcryptjs"),
    import("drizzle-orm"),
    import("../db"),
    import("../db/schema"),
  ]);
  const name = process.env.ADMIN_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!name || !email || !password) {
    throw new Error(
      "Imposta ADMIN_NAME, ADMIN_EMAIL e ADMIN_PASSWORD in .env.local prima del seed.",
    );
  }
  if (password.length < 12) {
    throw new Error("La password admin deve contenere almeno 12 caratteri.");
  }

  const [existingAdmin] = await db
    .select({ id: admins.id })
    .from(admins)
    .where(eq(admins.email, email))
    .limit(1);

  if (existingAdmin) {
    throw new Error(`Esiste già un admin con email ${email}.`);
  }

  const passwordHash = await hash(password, 12);
  await db.insert(admins).values({ name, email, passwordHash });
  console.info(`Admin creato: ${email}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Errore durante il seed admin.");
  process.exitCode = 1;
});
