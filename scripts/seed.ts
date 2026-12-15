import { neon } from "@neondatabase/serverless";

async function seedPreview() {
  if (process.env.VERCEL_ENV !== "preview") {
    console.log("Skipping database seed outside Vercel Preview.");
    return;
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required for Preview builds.");
  }

  const sql = neon(databaseUrl);

  await sql`SELECT 1`;
}

seedPreview().catch((error: unknown) => {
  console.error("Preview database seed failed:", error);
  process.exitCode = 1;
});
