interface ShelfLabelProps {
  year: number;
  count: number;
}

export default function ShelfLabel({ year, count }: ShelfLabelProps) {
  return (
    <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#F5F0E0] border border-[#C4B998] rounded-sm shadow-sm">
      <span className="font-mono font-bold text-sm text-[#4a3f30]">
        {year}
      </span>
      <span className="font-mono text-[10px] text-[#8B7B68]">
        {count} closure{count !== 1 ? 's' : ''}
      </span>
    </div>
  );
}
