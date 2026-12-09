"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function Search() {
  const router = useRouter();
  const q = useSearchParams().get("q") ?? "";

  return (
    <input
      type="search"
      defaultValue={q}
      onChange={(event) =>
        router.push(`/shows?q=${encodeURIComponent(event.target.value)}`)
      }
      placeholder="Search…"
      aria-label="Search shows"
    />
  );
}
