"use client";

import { signIn } from "next-auth/react";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <button
        className="rounded bg-black px-4 py-2 text-white dark:bg-white dark:text-black"
        onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
      >
        Continue with Google
      </button>
    </main>
  );
}
