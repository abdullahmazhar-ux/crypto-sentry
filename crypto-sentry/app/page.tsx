export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-8 text-center">
      <h1 className="mb-4 text-3xl font-semibold">Welcome to Crypto Sentry</h1>
      <p className="mb-6 max-w-xl text-lg text-zinc-600">
        Your authentication and dashboard flow are now set up. Use the login or signup pages to continue.
      </p>
      <div className="flex gap-4">
        <a href="/signup" className="rounded bg-black px-4 py-2 text-white">
          Sign Up
        </a>
        <a href="/login" className="rounded border border-black px-4 py-2">
          Login
        </a>
      </div>
    </main>
  );
}
