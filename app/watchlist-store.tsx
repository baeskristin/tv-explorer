import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export async function getWatchlist(owner_id: string): Promise<string[]> {
  const rows = await sql`SELECT name FROM watchlist WHERE owner_id = ${owner_id} ORDER BY id`;
  return rows.map((r) => r.name as string);
}

export async function addToWatchlist(name: string, owner_id: string): Promise<void> {
  await sql`INSERT INTO watchlist (name, owner_id) VALUES (${name}, ${owner_id})`;
}

export async function removeFromWatchlist(name: string, owner_id: string): Promise<void> {
  await sql`DELETE FROM watchlist WHERE name = ${name} AND owner_id = ${owner_id}
  `;
}