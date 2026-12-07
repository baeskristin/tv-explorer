import Link from "next/link";

export const instant = false;

type Show = {
  id: number;
  name: string;
  genres: string[];
  premiered: string | null;
  rating: { average: number | null };
  image: { medium: string } | null;
};

export default async function ShowDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`https://api.tvmaze.com/shows/${id}`);
  if (res.status === 404) {
    return (
      <article>
        <h1>Show not found</h1>
        <p>We couldn&apos;t find a show with ID {id}.</p>
        <Link href="/shows">Browse all shows</Link>
      </article>
    );
  }
  if (!res.ok) {
    throw new Error(`Failed to load show ${id}: ${res.status}`);
  }

  const show: Show = await res.json();

  return (
    <article>
      <h1>
        {show.name} (#{show.id})
      </h1>
      {show.image && <img src={show.image.medium} alt={show.name} />}
      <p>Genres: {show.genres.join(", ") || "—"}</p>
      <p>
        Premiered: {show.premiered ?? "—"} · Rating:{" "}
        {show.rating.average ?? "—"}
      </p>
    </article>
  );
}
