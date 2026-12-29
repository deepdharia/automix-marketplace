import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold mb-4">AutoMix Marketplace</h1>
      <p className="text-xl text-gray-300 mb-8 text-center max-w-2xl">
        The platform where independent artists sell music and listeners enjoy seamless AutoMix transitions. Better continuous listening than Spotify, Apple Music, or YouTube Music.
      </p>
      <div className="flex gap-4">
        <Link href="/browse" className="bg-emerald-600 hover:bg-emerald-700 px-6 py-3 rounded-lg font-semibold">
          Browse Music
        </Link>
        <Link href="/sell" className="border border-emerald-600 hover:bg-emerald-900 px-6 py-3 rounded-lg font-semibold">
          Sell Your Music
        </Link>
      </div>
    </main>
  );
}
