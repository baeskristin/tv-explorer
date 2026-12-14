import { connection } from "next/server";
import { revalidatePath } from "next/cache";
import { Suspense } from "react";
import { getWatchlist, removeFromWatchlist } from "../../watchlist-store";

export default async function WatchlistPage() {
  return (
    <Suspense fallback={<p>Loading watchlist...</p>}>
      <WatchlistContent />
    </Suspense>
  );
}

async function removeFromWatchlistAction(name: string) {
  "use server";
  await removeFromWatchlist(name);
  revalidatePath("/shows");
  revalidatePath("/shows/watchlist");
}

async function WatchlistContent() {
  await connection();
  const watchlist = await getWatchlist();
  return (
    <ul>
      {watchlist.length ? (
        watchlist.map((name, index) => (
          <li key={`${name}-${index}`}>
            {name}
            <form action={removeFromWatchlistAction.bind(null, name)}>
              <button type="submit">Entfernen</button>
            </form>
          </li>
        ))
      ) : (
        <li>empty</li>
      )}
    </ul>
  );
}
