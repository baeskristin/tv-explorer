"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/auth/client";

export default function AuthStatus() {
  const router = useRouter();
  const { data: session, isPending } = auth.useSession();
  const [error, setError] = useState("");

  async function handleSignOut() {
    setError("");

    try {
      const result = await auth.signOut();
      if (result.error) {
        setError(result.error.message ?? "Sign out failed.");
        return;
      }

      router.refresh();
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Sign out failed.");
    }
  }

  if (isPending) {
    return <span aria-live="polite">Checking sign-in…</span>;
  }

  if (!session?.user) {
    return (
      <div className="flex flex-col items-end">
        <Link href="/auth/sign-in" className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800">Sign in</Link>
        {error && <span role="alert">{error}</span>}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end">
      <span>{session.user.name || session.user.email}</span>
      <button type="button" onClick={handleSignOut} className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800">Log out</button>
      {error && <span role="alert">{error}</span>}
    </div>
  );
}
