import { io } from "next/cache";
import { Suspense } from "react";
import { watchlist } from "../watchlist-store";

async function WatchlistContent() {
  await io();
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

export default function WatchlistPage() {
  return (
    <Suspense fallback={<p>Loading watchlist...</p>}>
      <WatchlistContent />
    </Suspense>
  );
}
