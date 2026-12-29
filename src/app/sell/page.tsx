"use client";

import { useState } from "react";

export default function SellPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-8 max-w-2xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-emerald-400 mb-4">Track Submitted!</h1>
        <p>Your music is under review. Once approved, it will appear in the marketplace with AutoMix analysis.</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Sell Your Music</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-2">Track Title</label>
          <input required className="w-full bg-gray-900 border border-gray-700 p-3 rounded" />
        </div>
        <div>
          <label className="block mb-2">Artist Name</label>
          <input required className="w-full bg-gray-900 border border-gray-700 p-3 rounded" />
        </div>
        <div>
          <label className="block mb-2">Price (₹, 0 for free)</label>
          <input type="number" min="0" defaultValue="0" className="w-full bg-gray-900 border border-gray-700 p-3 rounded" />
        </div>
        <div>
          <label className="block mb-2">Audio File</label>
          <input type="file" accept="audio/*" required className="w-full" />
        </div>
        <div>
          <label className="block mb-2">Rights Declaration</label>
          <textarea required placeholder="I own the rights to this recording..." className="w-full bg-gray-900 border border-gray-700 p-3 rounded h-24" />
        </div>
        <button type="submit" className="bg-emerald-600 px-6 py-3 rounded font-semibold w-full">
          Submit for Review
        </button>
      </form>
    </div>
  );
}
