"use client";

import React from "react";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-green-100 via-emerald-200 to-green-50 text-center p-8">
      <h1 className="text-5xl font-extrabold text-green-900 drop-shadow-md mb-6">
        🐆 Wildlife of Pakistan
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl leading-relaxed mb-10">
        Pakistan is home to diverse wildlife, from snow leopards in the
        mountains to dolphins in the Indus River. Discover their beauty and
        importance in our ecosystem.
      </p>
      <Link
        href="/animals"
        className="px-6 py-3 rounded-full bg-green-600 text-white font-semibold hover:bg-green-700 transition shadow-lg"
      >
        Explore Animals →
      </Link>
    </main>
  );
}
