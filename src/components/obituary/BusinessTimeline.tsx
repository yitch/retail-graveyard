'use client';

import { TimelineEvent } from '@/lib/types';

interface BusinessTimelineProps {
  events: TimelineEvent[];
}

const TYPE_COLORS: Record<string, string> = {
  birth: '#059669',
  growth: '#2563EB',
  peak: '#D97706',
  decline: '#F97316',
  death: '#DC2626',
  other: '#6B7280',
};

export default function BusinessTimeline({ events }: BusinessTimelineProps) {
  if (!events || events.length === 0) return null;

  return (
    <div className="relative pl-8">
      {/* Vertical line */}
      <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-[#3a3530]" />

      <div className="space-y-5">
        {events.map((event, i) => {
          const color = TYPE_COLORS[event.type] || TYPE_COLORS.other;
          const isDeath = event.type === 'death';

          return (
            <div key={i} className="relative flex items-start gap-4">
              {/* Dot or X marker */}
              <div
                className="absolute -left-8 top-0.5 w-[22px] h-[22px] rounded-full flex items-center justify-center text-[11px] font-bold border-2 z-10"
                style={{
                  borderColor: color,
                  backgroundColor: isDeath ? color : '#1e1b18',
                  color: isDeath ? '#fff' : color,
                }}
              >
                {isDeath ? '\u2716' : '\u25CF'}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 pb-1">
                <span className="text-xs font-mono font-bold" style={{ color }}>
                  {event.year}
                  {event.month && `.${String(event.month).padStart(2, '0')}`}
                </span>
                <p className={`text-sm mt-0.5 leading-relaxed ${isDeath ? 'text-[#E8E0D0] font-semibold' : 'text-[#B0A898]'}`}>
                  {event.event}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
