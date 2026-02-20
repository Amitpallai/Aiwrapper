import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-6 px-6">
      <h1 className="text-4xl font-bold">AI Wrapper SaaS Starter</h1>
      <p className="text-muted-foreground">
        Secure, scalable Next.js 14 starter with auth, billing, chat, model management, and admin controls.
      </p>
      <div className="flex gap-3">
        <Link href="/dashboard" className="rounded bg-black px-4 py-2 text-white dark:bg-white dark:text-black">
          Go to Dashboard
        </Link>
        <Link href="/sign-in" className="rounded border px-4 py-2">
          Sign in
        </Link>
      </div>
    </main>
  );
}
