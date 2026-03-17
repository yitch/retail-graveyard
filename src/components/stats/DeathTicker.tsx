'use client';

import { useEffect, useState } from 'react';

interface DeathTickerProps {
  total: number;
}

export default function DeathTicker({ total }: DeathTickerProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 30;
    const increment = total / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= total) {
        setCount(total);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [total]);

  return (
    <div className="text-center">
      <p className="font-display text-5xl md:text-6xl font-black text-[#C41E3A]">{count}</p>
      <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B6056] mt-1">
        F&amp;B businesses lost
      </p>
    </div>
  );
}
