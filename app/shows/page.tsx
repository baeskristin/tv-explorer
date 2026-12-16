import Image from "next/image";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import LikeButton from "./likeButton";
import Search from "./Search";
import { addToWatchlist, getWatchlist } from "../watchlist-store";
import { getAuthUser } from "@/lib/auth/server";
import { redirect } from "next/navigation";

export const instant = false;

type Show = { id: number; name: string; image: { medium: string } | null };

async function addToWatchlistAction(name: string) {
  "use server";
  const user = await getAuthUser();
  if (!user) redirect("/auth/sign-in");
  const ownerId = user.id;
  await addToWatchlist(name, ownerId);
  revalidatePath("/shows");
  revalidatePath("/shows/watchlist");
}

export default async function ShowsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const query = (await searchParams).q;
  const q = Array.isArray(query) ? query[0] : query;

  let shows: Show[];
  if (q) {
    const res = await fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(q)}`,
    );
    if (!res.ok) {
      throw new Error(`Failed to search shows: ${res.status}`);
    }
    const data: { show: Show }[] = await res.json();
    shows = data.map((result) => result.show);
  } else {
    await new Promise<void>((resolve) => setTimeout(resolve, 2000));
    const res = await fetch("https://api.tvmaze.com/shows?page=0");
    if (!res.ok) {
      throw new Error(`Failed to load shows: ${res.status}`);
    }
    shows = ((await res.json()) as Show[]).slice(0, 24);
  }

  const user = await getAuthUser();
  const ownerId = user?.id;
  const watchlist = ownerId ? await getWatchlist(ownerId) : [];

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">TV Shows</h1>
      <Search />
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
                    Kein Bild verfügbar
                  </div>
                )}
              </div>
              <h2 className="p-3 font-semibold">{show.name}</h2>
            </Link>
            <form
              action={addToWatchlistAction.bind(null, show.name)}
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