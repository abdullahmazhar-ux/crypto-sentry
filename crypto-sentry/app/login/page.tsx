// app/login/page.tsx
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Email identifier is required.");
      return;
    }

    if (!trimmedEmail.includes("@")) {
      setError("Please enter a valid email identifier.");
      return;
    }

    if (!password) {
      setError("Secure passkey is required.");
      return;
    }

    const result = await signIn("credentials", {
      email: trimmedEmail,
      password,
      redirect: false,
    });

    if (result?.ok) {
      router.push("/");
    } else {
      setError("Invalid email or passkey.");
    }
  }

  return (
    <main className="min-h-screen bg-[#020203] text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-12 lg:flex-row lg:items-center">
        <div className="mb-10 max-w-xl space-y-6 lg:mb-0 lg:w-1/2">
          <div className="inline-flex items-center gap-3 rounded-full border border-green-400/40 bg-white/5 px-4 py-2 text-sm text-green-300">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            SECURE ACCESS
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl font-black uppercase tracking-[0.35em] text-white">
              ACCESS TERMINAL
            </h1>
            <p className="max-w-lg text-sm text-zinc-400">
              Establish a secure link to Crypto Sentry. Enter your credential pair to initiate login and continue to the protected dashboard.
            </p>
          </div>
          <div className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_60px_rgba(16,185,129,0.12)]">
            <div className="text-xs uppercase tracking-[0.3em] text-zinc-500">Protocol active</div>
            <div className="text-2xl font-semibold text-white">Operator console</div>
            <div className="rounded-xl border border-green-400/10 bg-[#081011] p-4 text-sm text-zinc-400">
              Monitor your secure asset flow, audit trails, and login state from the terminal gateway.
            </div>
          </div>
        </div>

        <div className="w-full rounded-[2rem] border border-white/10 bg-[#050607] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)] lg:w-1/2">
          <div className="mb-6 space-y-3">
            <div className="text-xs uppercase tracking-[0.4em] text-zinc-500">Email Identifier</div>
            <h2 className="text-3xl font-bold text-white">INITIATE LOGIN</h2>
            <p className="text-sm text-zinc-400">Secure passkey entry is required for authentication.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.3em] text-zinc-500">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="operator@bitbash.io"
                className="w-full rounded-3xl border border-zinc-700 bg-[#081011] px-5 py-4 text-sm text-white outline-none transition focus:border-green-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.3em] text-zinc-500">Secure Passkey</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                className="w-full rounded-3xl border border-zinc-700 bg-[#081011] px-5 py-4 text-sm text-white outline-none transition focus:border-green-400"
              />
            </div>

            {error ? <p className="text-sm text-red-400">{error}</p> : null}

            <button
              type="submit"
              className="w-full rounded-3xl bg-gradient-to-r from-green-400 via-emerald-400 to-cyan-400 px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-black transition hover:brightness-110"
            >
              Initiate Login
            </button>
          </form>

          <div className="mt-6 border-t border-white/10 pt-6 text-center text-sm text-zinc-500">
            <div className="mb-4">or</div>
            <button
              type="button"
              className="inline-flex w-full items-center justify-center gap-3 rounded-3xl border border-zinc-700 bg-zinc-950 px-6 py-3 text-sm text-white transition hover:border-green-400"
            >
              Sign in with Google
            </button>
            <p className="mt-4 text-zinc-500">
              New operative?{' '}
              <a href="/signup" className="text-white underline decoration-green-400/40 underline-offset-4">
                Request Access
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
