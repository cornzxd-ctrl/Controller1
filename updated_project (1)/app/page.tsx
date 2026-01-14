"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to QQ</h1>
        <p className="text-gray-400 mb-8 text-lg">
          Build powerful, intelligent quotes by deeply understanding your
          business. Start by providing business information, services, pricing,
          and context so we can help you create high-value customer quotes.
        </p>

        <div className="flex gap-4 justify-center">
          <Link
            href="/builder"
            className="px-6 py-3 rounded-xl bg-white text-black font-semibold"
          >
            Start Building
          </Link>

          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-xl border border-white text-white font-semibold"
          >
            View Saved Quotes
          </Link>
        </div>
      </div>
    </main>
  );
}
