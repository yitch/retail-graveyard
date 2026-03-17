export default function ObituaryHeader() {
  return (
    <div className="text-center py-6 border-b-2 border-double border-[#3a3530]">
      <div className="border-2 border-[#5a4a3a] inline-block px-8 py-4">
        <h1 className="font-display text-2xl md:text-3xl font-black text-[#E8E0D0] tracking-[0.15em] uppercase">
          The Retail Graveyard
        </h1>
        <div className="flex items-center justify-center gap-3 mt-1">
          <div className="h-px flex-1 bg-[#5a4a3a]" />
          <span className="text-xs text-[#8B8072] tracking-[0.3em] uppercase">Obituary Notice</span>
          <div className="h-px flex-1 bg-[#5a4a3a]" />
        </div>
        <p className="text-[10px] text-[#6B6056] tracking-[0.2em] uppercase mt-1">
          Singapore &middot; Est. 2025
        </p>
      </div>
    </div>
  );
}
