import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export async function getWatchlist(): Promise<string[]> {
  const rows = await sql`SELECT name FROM watchlist ORDER BY id`;
  return rows.map((r) => r.name as string);
}

export async function addToWatchlist(name: string): Promise<void> {
  await sql`INSERT INTO watchlist (name) VALUES (${name})`;
}

export async function removeFromWatchlist(name: string): Promise<void> {
  await sql`DELETE FROM watchlist WHERE name = ${name}`;
}