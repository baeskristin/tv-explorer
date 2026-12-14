import { connection } from "next/server";
import { Suspense } from "react";
import { getWatchlist } from "../../watchlist-store";

export default async function WatchlistPage() {
  return (
    <Suspense fallback={<p>Loading watchlist...</p>}>
      <WatchlistContent />
    </Suspense>
  );
}

async function WatchlistContent() {
  await connection();
  const watchlist = await getWatchlist();
  return (
    <ul>
      {watchlist.length ? (
        watchlist.map((name) => <li key={name}>{name}</li>)
      ) : (
        <li>empty</li>
      )}
    </ul>
  );
}
