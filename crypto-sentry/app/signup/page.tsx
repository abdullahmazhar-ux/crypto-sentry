// app/signup/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError("Name is required.");
      return;
    }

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

    if (password.length < 6) {
      setError("Passkey must be at least 6 characters.");
      return;
    }

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: trimmedEmail, password, name: trimmedName }),
    });

    if (res.ok) {
      setSuccess("Account created successfully. Redirecting to login...");
      setTimeout(() => {
        router.push("/login");
      }, 1000);
    } else {
      const data = await res.json();
      setError(data.error || "Signup failed.");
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
              Establish a secure link to Crypto Sentry. Create your operative account and then sign in to reach the protected dashboard.
            </p>
          </div>
          <div className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_60px_rgba(16,185,129,0.12)]">
            <div className="text-xs uppercase tracking-[0.3em] text-zinc-500">User provisioning</div>
            <div className="text-2xl font-semibold text-white">Secure onboarding</div>
            <div className="rounded-xl border border-green-400/10 bg-[#081011] p-4 text-sm text-zinc-400">
              New operator access is granted after identity verification and account setup.
            </div>
          </div>
        </div>

        <div className="w-full rounded-[2rem] border border-white/10 bg-[#050607] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)] lg:w-1/2">
          <div className="mb-6 space-y-3">
            <div className="text-xs uppercase tracking-[0.4em] text-zinc-500">User Identity</div>
            <h2 className="text-3xl font-bold text-white">Create Account</h2>
            <p className="text-sm text-zinc-400">Register a new secure terminal identity for access.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.3em] text-zinc-500">Operator Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Operator name"
                className="w-full rounded-3xl border border-zinc-700 bg-[#081011] px-5 py-4 text-sm text-white outline-none transition focus:border-green-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.3em] text-zinc-500">Email Identifier</label>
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
            {success ? <p className="text-sm text-emerald-400">{success}</p> : null}

            <button
              type="submit"
              className="w-full rounded-3xl bg-gradient-to-r from-green-400 via-emerald-400 to-cyan-400 px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-black transition hover:brightness-110"
            >
              Request Access
            </button>
          </form>

          <div className="mt-6 border-t border-white/10 pt-6 text-center text-sm text-zinc-500">
            <p>
              Already registered?{' '}
              <a href="/login" className="text-white underline decoration-green-400/40 underline-offset-4">
                Initiate Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
