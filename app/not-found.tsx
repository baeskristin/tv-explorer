import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Seite nicht gefunden</h1>
      <Link href="/shows">TV-Shows durchsuchen</Link>
    </main>
  );
}
