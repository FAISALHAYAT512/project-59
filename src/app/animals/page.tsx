"use client";

import React from "react";
import Link from "next/link";

export default function AnimalsPage() {
  const animals = [
    {
      name: "Snow Leopard",
      img: "https://images.unsplash.com/photo-1618826411640-7db7bf78490c",
      desc: "Rare and majestic, found in the mountains of northern Pakistan.",
    },
    {
      name: "Indus River Dolphin",
      img: "https://images.unsplash.com/photo-1602216056092-b1e6c7a6c7c1",
      desc: "A blind freshwater dolphin, one of the most endangered mammals.",
    },
    {
      name: "Markhor",
      img: "https://images.unsplash.com/photo-1615817416086-9d3e5e3e3a34",
      desc: "National animal of Pakistan, famous for its spiral horns.",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-100 to-green-50 p-10">
      <h1 className="text-4xl font-bold text-center text-green-900 mb-10">
        🦌 Famous Animals of Pakistan
      </h1>
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {animals.map((animal, i) => (
          <div
            key={i}
            className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={animal.img}
              alt={animal.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-green-700 mb-3">
                {animal.name}
              </h2>
              <p className="text-gray-600">{animal.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/"
          className="px-6 py-2 rounded-full bg-green-600 text-white font-semibold hover:bg-green-700 transition"
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
