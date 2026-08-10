import React from 'react';
import { RotateCcw } from 'lucide-react';
import { CATEGORIES, COLOR_FILTERS } from '../../data/products';
import { formatPKR } from '../../utils/currency';

export interface FilterState {
  category: string | null;
  size: string | null;
  color: string | null;
  maxPrice: number;
  inStockOnly: boolean;
}

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onFilterChange,
  onReset,
  hasActiveFilters
}) => {
  return (
    <aside className="w-64 shrink-0 space-y-8 select-none text-neutral-900 pr-4">
      {/* Top Header & Reset */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
        <h3 className="font-mono text-xs font-bold tracking-widest uppercase text-neutral-950">
          FILTERS
        </h3>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="text-[11px] font-mono text-neutral-500 hover:text-neutral-950 flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>RESET ALL</span>
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="space-y-3">
        <h4 className="font-mono text-xs font-bold tracking-wider uppercase text-neutral-800">
          CATEGORY
        </h4>
        <div className="space-y-1.5 text-sm">
          <button
            onClick={() => onFilterChange({ ...filters, category: null })}
            className={`w-full text-left py-1 text-xs font-mono transition-colors ${
              filters.category === null ? 'font-bold text-black' : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            • All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onFilterChange({ ...filters, category: cat.slug })}
              className={`w-full text-left py-1 text-xs font-mono transition-colors flex items-center justify-between ${
                filters.category === cat.slug ? 'font-bold text-black' : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              <span>{cat.name}</span>
              <span className="text-[10px] text-neutral-400">({cat.itemCount})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div className="space-y-3">
        <h4 className="font-mono text-xs font-bold tracking-wider uppercase text-neutral-800">
          SIZE
        </h4>
        <div className="grid grid-cols-3 gap-2">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() =>
                onFilterChange({
                  ...filters,
                  size: filters.size === size ? null : size
                })
              }
              className={`py-2 text-xs font-mono font-bold rounded-lg border transition-all ${
                filters.size === size
                  ? 'bg-neutral-950 text-white border-neutral-950 shadow-xs'
                  : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div className="space-y-3">
        <h4 className="font-mono text-xs font-bold tracking-wider uppercase text-neutral-800">
          COLOR
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {COLOR_FILTERS.map((col) => (
            <button
              key={col.name}
              onClick={() =>
                onFilterChange({
                  ...filters,
                  color: filters.color === col.value ? null : col.value
                })
              }
              className={`flex items-center gap-2 p-2 rounded-lg border text-xs font-mono transition-all ${
                filters.color === col.value
                  ? 'bg-neutral-950 text-white border-neutral-950 shadow-xs'
                  : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
              }`}
            >
              <span
                className="w-3.5 h-3.5 rounded-full border border-neutral-300 shrink-0"
                style={{ backgroundColor: col.hex }}
              />
              <span className="truncate">{col.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="font-bold uppercase text-neutral-800">MAX PRICE</span>
          <span className="text-neutral-950 font-bold">{formatPKR(filters.maxPrice)}</span>
        </div>
        <input
          type="range"
          min="4000"
          max="25000"
          step="500"
          value={filters.maxPrice}
          onChange={(e) =>
            onFilterChange({ ...filters, maxPrice: Number(e.target.value) })
          }
          className="w-full accent-neutral-950 cursor-pointer"
        />
        <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400">
          <span>PKR 4,000</span>
          <span>PKR 25,000</span>
        </div>
      </div>

      {/* Availability Toggle */}
      <div className="pt-2 border-t border-neutral-200">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) =>
              onFilterChange({ ...filters, inStockOnly: e.target.checked })
            }
            className="w-4 h-4 rounded accent-neutral-950 cursor-pointer"
          />
          <span className="font-mono text-xs font-bold uppercase text-neutral-800">
            IN STOCK ONLY
          </span>
        </label>
      </div>
    </aside>
  );
};
