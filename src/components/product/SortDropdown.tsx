import React from 'react';
import { ArrowUpDown } from 'lucide-react';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

interface SortDropdownProps {
  value: SortOption;
  onChange: (sort: SortOption) => void;
}

export const SortDropdown: React.FC<SortDropdownProps> = ({ value, onChange }) => {
  return (
    <div className="relative inline-flex items-center">
      <div className="flex items-center gap-1.5 px-3.5 py-2 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 rounded-xl text-xs font-mono font-bold tracking-wider text-neutral-900 transition-colors shadow-xs">
        <ArrowUpDown className="w-3.5 h-3.5 text-neutral-500" />
        <span className="hidden sm:inline text-neutral-400 font-normal">SORT:</span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as SortOption)}
          className="bg-transparent text-neutral-950 font-bold focus:outline-none cursor-pointer uppercase"
        >
          <option value="featured">Featured Drops</option>
          <option value="newest">Newest First</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
};
