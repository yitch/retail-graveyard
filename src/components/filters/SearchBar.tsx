'use client';

import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

/** Strip HTML tags to prevent XSS via search input */
function stripHtmlTags(input: string): string {
  return input.replace(/<[^>]*>/g, '');
}

const MAX_SEARCH_LENGTH = 200;

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitized = stripHtmlTags(e.target.value).slice(0, MAX_SEARCH_LENGTH);
    onChange(sanitized);
  };

  return (
    <div className="relative flex items-center">
      <Search
        size={16}
        className="absolute left-3 text-[#8B7B68] pointer-events-none"
      />
      <input
        type="text"
        value={value}
        onChange={handleChange}
        maxLength={MAX_SEARCH_LENGTH}
        placeholder="Search dead businesses..."
        className="w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-[#F5F0E0] border border-[#C4B998] text-[#4a3f30] placeholder:text-[#A09880] focus:outline-none focus:ring-2 focus:ring-[#C41E3A] focus:ring-offset-1"
      />
    </div>
  );
}
