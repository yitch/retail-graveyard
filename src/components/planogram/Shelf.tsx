'use client';

import { Business } from '@/lib/types';
import Package from './Package';
import ShelfLabel from './ShelfLabel';

interface ShelfProps {
  year: number;
  businesses: Business[];
  onBusinessClick: (business: Business) => void;
}

export default function Shelf({ year, businesses, onBusinessClick }: ShelfProps) {
  return (
    <div className="mb-4">
      {/* Shelf surface with packages */}
      <div className="relative">
        {/* Back panel */}
        <div
          className="absolute inset-0 -top-2 rounded-t-lg"
          style={{
            background: 'linear-gradient(180deg, #D0C8B8 0%, #DDD5C5 100%)',
          }}
        />

        {/* Packages row - horizontal scroll */}
        <div
          className="relative z-10 flex items-end gap-3 px-4 pt-6 pb-1 overflow-x-auto"
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: '#8B7355 transparent',
          }}
        >
          {businesses.map((biz) => (
            <Package
              key={biz.id}
              business={biz}
              onClick={() => onBusinessClick(biz)}
            />
          ))}

          {businesses.length === 0 && (
            <div className="flex items-center justify-center w-full py-12 text-[#8B7B68] text-sm italic">
              Empty shelf. Nothing left.
            </div>
          )}
        </div>

        {/* 3D wooden shelf edge */}
        <div
          className="relative z-20 h-5 rounded-b-sm"
          style={{
            background: 'linear-gradient(180deg, #8B7355 0%, #A0896C 25%, #C4AA82 50%, #B89B6E 100%)',
            boxShadow: '0 4px 10px rgba(0,0,0,0.3), inset 0 2px 0 rgba(255,255,255,0.1)',
            borderBottom: '3px solid #6B5B3F',
          }}
        />
      </div>

      {/* Shelf label at the bottom */}
      <div className="mt-1 pl-2">
        <ShelfLabel year={year} count={businesses.length} />
      </div>
    </div>
  );
}
