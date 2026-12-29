"use client";

import { useParams } from "next/navigation";
import { useState } from "react";

const tracks: Record<string, any> = {
  "1": { title: "Delhi Nights", artist: "Indie Collective", bpm: 98, price: 49 },
  "2": { title: "Monsoon Groove", artist: "Raga Beats", bpm: 110, price: 79 },
  "3": { title: "Chai & Chill", artist: "Local Vibes", bpm: 85, price: 0 },
};

export default function TrackPage() {
  const params = useParams();
  const id = params.id as string;
  const track = tracks[id] || tracks["1"];
  const [playing, setPlaying] = useState(false);

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold">{track.title}</h1>
      <p className="text-2xl text-gray-400">{track.artist}</p>
      <p className="text-emerald-400 mt-2">{track.bpm} BPM · AutoMix ready</p>
      <div className="mt-8 bg-gray-900 p-6 rounded-xl">
        <div className="h-32 bg-gradient-to-r from-emerald-900 to-black rounded mb-4 flex items-center justify-center">
          Waveform placeholder
        </div>
        <button
          onClick={() => setPlaying(!playing)}
          className="bg-emerald-600 px-6 py-3 rounded font-semibold"
        >
          {playing ? "Pause" : "Play with AutoMix"}
        </button>
        <p className="mt-4 text-lg">{track.price === 0 ? "Free stream" : `Buy for ₹${track.price}`}</p>
      </div>
      <p className="mt-6 text-gray-500 text-sm">
        Full Smart AutoMix (beat alignment, tempo match, bass swap) activates when multiple tracks are in queue. Powered by the local analysis engine from the Automix project.
      </p>
    </div>
  );
}
