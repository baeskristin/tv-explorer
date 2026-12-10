"use client";

export default function ShowError({ error, reset }: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>Serie konnte nicht geladen werden</h2>
      <p>{error.message}</p>
      <button onClick={reset}>Erneut versuchen</button>
    </div>
  );
}
