import { getWatchlist } from "../../watchlist-store";

export const instant = false;

export default async function WatchlistPage() {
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
