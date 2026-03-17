export default function ExpiryStamp({ className = '' }: { className?: string }) {
  return (
    <div
      className={`
        absolute pointer-events-none select-none
        transform -rotate-12
        text-[#CC0000] border-[3px] border-[#CC0000]
        px-3 py-1 rounded-sm
        font-black text-xs uppercase tracking-[0.2em]
        opacity-70
        ${className}
      `}
      style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
      aria-hidden="true"
    >
      EXPIRED
    </div>
  );
}
