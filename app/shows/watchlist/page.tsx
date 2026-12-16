import { connection } from "next/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getWatchlist, removeFromWatchlist } from "../../watchlist-store";
import { getAuthUser } from "@/lib/auth/server";

export default async function WatchlistPage() {
  return (
    <Suspense fallback={<p>Loading watchlist...</p>}>
      <WatchlistContent />
    </Suspense>
  );
}

async function removeFromWatchlistAction(name: string) {
  "use server";
  const user = await getAuthUser();
  if (!user) redirect("/auth/sign-in");
  const ownerId = user.id;
  await removeFromWatchlist(name, ownerId);
  revalidatePath("/shows");
  revalidatePath("/shows/watchlist");
}

async function WatchlistContent() {
  await connection();
  const user = await getAuthUser();
  if (!user) redirect("/auth/sign-in");
  const ownerId = user.id;
  const watchlist = await getWatchlist(ownerId);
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
