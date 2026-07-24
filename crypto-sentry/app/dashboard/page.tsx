"use client";

import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  async function handleLogout() {
    await signOut({ redirect: false });
    router.push("/login");
  }

  if (status === "loading") {
    return <div className="p-6">Loading...</div>;
  }

  if (!session) {
    return null;
  }

  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <button
          onClick={handleLogout}
          className="rounded bg-black px-4 py-2 text-white"
        >
          Logout
        </button>
      </div>
      <p>Welcome, {session.user?.email}</p>
      <p className="mt-2 text-sm text-gray-600">
        This page is protected and only visible when you are signed in.
      </p>
    </div>
  );
}
