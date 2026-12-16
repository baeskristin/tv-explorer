import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getAuthUser } from "@/lib/auth/server";
import NavLink from "./navLink";

export default function ShowsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<p className="px-4 py-8">Checking your session…</p>}>
      <AuthenticatedShowsLayout>{children}</AuthenticatedShowsLayout>
    </Suspense>
  );
}

async function AuthenticatedShowsLayout({children}: {children: React.ReactNode}) {
  await connection();
  const user = await getAuthUser();
  if (!user) redirect("/auth/sign-in");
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
