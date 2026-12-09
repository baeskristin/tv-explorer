import NavLink from "./navLink";

export default function ShowsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <nav
        aria-label="Show navigation"
        className="mb-6 flex w-fit flex-wrap items-center gap-1 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-sm dark:border-neutral-700 dark:bg-neutral-900"
      >
        <NavLink href="/shows">All</NavLink>
        <NavLink href="/shows/watchlist">Watchlist</NavLink>
      </nav>
      {children}
    </section>
  );
}
