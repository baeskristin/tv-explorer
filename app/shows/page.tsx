import Link from "next/link";

export const instant = false;

type Show = { id: number; name: string; image: { medium: string } | null };

export default async function ShowsPage() {
  const res = await fetch("https://api.tvmaze.com/shows?page=0");
  const shows: Show[] = await res.json();

  return (
    <ul>
      {shows.map((show) => (
        <li key={show.id}>
          <Link href={`/shows/${show.id}`}>{show.name}</Link>
        </li>
      ))}
    </ul>
  );
}