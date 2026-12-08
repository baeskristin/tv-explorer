import Image from "next/image";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import LikeButton from "./likeButton";
import { watchlist } from "./watchlist-store";

export const instant = false;

type Show = { id: number; name: string; image: { medium: string } | null };

async function addToWatchlist(name: string) {
  "use server";
  watchlist.push(name);
  revalidatePath("/shows");
}

export default async function ShowsPage() {
  const res = await fetch("https://api.tvmaze.com/shows?page=0");
  const shows: Show[] = await res.json();

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">TV Shows</h1>
      <LikeButton />
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {shows.map((show) => (
          <li
            key={show.id}
            className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-neutral-700 dark:bg-neutral-900"
          >
            <Link
              href={`/shows/${show.id}`}
              className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <div className="relative aspect-[2/3]">
                {show.image?.medium ? (
                  <Image
                    src={show.image.medium}
                    alt={show.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-neutral-100 text-sm text-neutral-500 dark:bg-neutral-800">
                    No image available
                  </div>
                )}
              </div>
              <h2 className="p-3 font-semibold">{show.name}</h2>
            </Link>
            <form
              action={addToWatchlist.bind(null, show.name)}
              className="px-3 pb-3"
            >
              <button type="submit">＋ Watchlist</button>
            </form>
          </li>
        ))}
      </ul>
      <p>Watchlist: {watchlist.join(", ") || "empty"}</p>
    </main>
  );
}