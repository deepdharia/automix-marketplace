"use client";

import { useState } from "react";
import Link from "next/link";

const sampleTracks = [
  { id: "1", title: "Delhi Nights", artist: "Indie Collective", bpm: 98, price: 49, genre: "Indie" },
  { id: "2", title: "Monsoon Groove", artist: "Raga Beats", bpm: 110, price: 79, genre: "Electronic" },
  { id: "3", title: "Chai & Chill", artist: "Local Vibes", bpm: 85, price: 0, genre: "Lo-fi" },
];

export default function BrowsePage() {
  const [tracks] = useState(sampleTracks);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Browse Tracks</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tracks.map((track) => (
          <div key={track.id} className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h2 className="text-2xl font-semibold">{track.title}</h2>
            <p className="text-gray-400">{track.artist}</p>
            <p className="text-sm text-emerald-400 mt-2">{track.bpm} BPM · {track.genre}</p>
            <p className="text-lg mt-4">{track.price === 0 ? "Free" : `₹${track.price}`}</p>
            <Link href={`/track/${track.id}`} className="mt-4 inline-block bg-emerald-600 px-4 py-2 rounded">
              Play / Buy
            </Link>
          </div>
        ))}
      </div>
      <Link href="/" className="mt-8 inline-block text-emerald-400">← Back</Link>
    </div>
  );
}
