'use client';

import { Search } from 'lucide-react';
import Link from 'next/link';

interface HeaderProps {
  onSearchToggle?: () => void;
}

export default function Header({ onSearchToggle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-[#1a1a1a] border-b border-[#333] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="text-3xl" aria-hidden="true">🪦</span>
          <div>
            <h1
              className="text-xl md:text-2xl font-black text-[#E8E0D0] tracking-tight uppercase leading-none"
              style={{
                fontFamily: '"Oswald", "Bebas Neue", "Barlow Condensed", "Arial Narrow", system-ui, sans-serif',
                fontStretch: 'condensed',
              }}
            >
              RETAIL GRAVEYARD
            </h1>
            <p className="text-[10px] md:text-xs text-[#8B8072] tracking-[0.2em] uppercase mt-0.5">
              Singapore F&amp;B &middot; 2015&ndash;2025
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <button
            onClick={onSearchToggle}
            className="p-2 rounded-lg hover:bg-[#2a2a2a] transition-colors text-[#8B8072] hover:text-[#E8E0D0]"
            aria-label="Search businesses"
          >
            <Search size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
