import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/server";

export const instant = false;

export default async function SignInPage({searchParams}: {searchParams: Promise<{ error?: string | string[]}>}) {
  const { error } = await searchParams;
  const hasSignInError =
    error === "invalid-credentials" || (Array.isArray(error) && error.includes("invalid-credentials"));

  async function login(formData: FormData) {
    "use server";

    const email = formData.get("email");
    const password = formData.get("password");
    if (typeof email !== "string" || !email || typeof password !== "string" || !password) redirect("/auth/sign-in?error=invalid-credentials");

    const result = await auth.signIn.email({ email, password });
    if (result.error) redirect("/auth/sign-in?error=invalid-credentials");
    redirect("/shows");
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-10">
      <section className="w-full rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-900 sm:p-8">
        <p className="mb-2 text-sm font-medium text-blue-700 dark:text-blue-400">
          TV Explorer
        </p>
        <h1 className="text-3xl font-bold">Sign in</h1>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
          Sign in to manage your watchlist.
        </p>
        <form action={login} className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              className="rounded-lg border border-neutral-300 bg-transparent px-3 py-2.5 font-normal outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 dark:border-neutral-600"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              className="rounded-lg border border-neutral-300 bg-transparent px-3 py-2.5 font-normal outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 dark:border-neutral-600"
            />
          </label>
          {hasSignInError && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300"
            >
              Sign in failed. Check your email and password.
            </p>
          )}
          <button
            type="submit"
            className="mt-1 rounded-lg bg-blue-700 px-4 py-2.5 font-medium text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Sign in
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-neutral-600 dark:text-neutral-400">
          Don’t have an account?{" "}
          <Link
            href="/auth/sign-up"
            className="font-medium text-blue-700 underline-offset-4 hover:underline dark:text-blue-400"
          >
            Sign up
          </Link>
        </p>
      </section>
    </main>
  );
}
