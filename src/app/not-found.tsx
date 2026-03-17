import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#141210] flex flex-col items-center justify-center px-4">
      <span className="text-8xl mb-6">🪦</span>
      <h1 className="font-display text-4xl font-black text-[#E8E0D0] tracking-tight uppercase mb-3">
        404
      </h1>
      <p className="text-lg text-[#8B8072] italic mb-8">
        This page has also ceased operations.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-[#2a2520] hover:bg-[#3a3530] text-[#E8E0D0] rounded-lg text-sm font-medium transition-colors"
      >
        Return to the Graveyard
      </Link>
    </div>
  );
}
