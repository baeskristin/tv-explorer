import { io } from "next/cache";
import { getWatchlist } from "../../watchlist-store";

export default async function WatchlistPage() {
  await io();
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
