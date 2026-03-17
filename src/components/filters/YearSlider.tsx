'use client';

interface YearSliderProps {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
}

export default function YearSlider({ min, max, value, onChange }: YearSliderProps) {
  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMin = parseInt(e.target.value);
    onChange([Math.min(newMin, value[1]), value[1]]);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMax = parseInt(e.target.value);
    onChange([value[0], Math.max(newMax, value[0])]);
  };

  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-xs text-[#6B6056] min-w-[3ch]">{value[0]}</span>

      <div className="relative flex-1 h-6 flex items-center">
        {/* Track background */}
        <div className="absolute w-full h-1.5 bg-[#D4C9A8] rounded-full" />
        {/* Active range highlight */}
        <div
          className="absolute h-1.5 bg-[#C41E3A] rounded-full"
          style={{
            left: `${((value[0] - min) / (max - min)) * 100}%`,
            right: `${100 - ((value[1] - min) / (max - min)) * 100}%`,
          }}
        />

        <input
          type="range"
          min={min}
          max={max}
          value={value[0]}
          onChange={handleMinChange}
          className="absolute w-full appearance-none bg-transparent pointer-events-auto z-10 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#C41E3A] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#F5F0E0] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md"
          aria-label="Start year"
        />
        <input
          type="range"
          min={min}
          max={max}
          value={value[1]}
          onChange={handleMaxChange}
          className="absolute w-full appearance-none bg-transparent pointer-events-auto z-10 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#C41E3A] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#F5F0E0] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md"
          aria-label="End year"
        />
      </div>

      <span className="font-mono text-xs text-[#6B6056] min-w-[3ch] text-right">{value[1]}</span>
    </div>
  );
}
