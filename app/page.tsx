import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 items-center px-4 py-12">
      <section className="w-full rounded-2xl border border-neutral-200 bg-white px-6 py-10 shadow-sm dark:border-neutral-700 dark:bg-neutral-900 sm:px-12 sm:py-14">
        <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
          TV Explorer
        </p>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
          Find your next favorite show.
        </h1>
        <p className="mt-4 max-w-xl text-neutral-600 dark:text-neutral-400">
          Discover TV shows and save your favorites to your personal watchlist.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/shows"
            className="rounded-lg bg-blue-700 px-4 py-2.5 font-medium text-white transition hover:bg-blue-800"
          >
            Explore shows
          </Link>
          <Link
            href="/shows/watchlist"
            className="rounded-lg border border-neutral-300 px-4 py-2.5 font-medium transition hover:bg-neutral-100 dark:border-neutral-600 dark:hover:bg-neutral-800"
          >
            My watchlist
          </Link>
        </div>
      </section>
    </main>
  );
}
