import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import type { FilterState } from './FilterSidebar';
import { CATEGORIES, COLOR_FILTERS } from '../../data/products';
import { formatPKR } from '../../utils/currency';

interface MobileFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
  totalProductsCount: number;
}

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const MobileFilterDrawer: React.FC<MobileFilterDrawerProps> = ({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  onReset,
  hasActiveFilters,
  totalProductsCount
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end select-none animate-fadeIn">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

      {/* Drawer */}
      <div className="relative w-full max-w-sm bg-white text-neutral-900 h-full flex flex-col justify-between shadow-2xl z-10 overflow-y-auto animate-slideInRight">
        
        {/* Header */}
        <div className="p-5 flex items-center justify-between border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <h3 className="font-mono text-sm font-bold tracking-widest uppercase text-neutral-950">
              FILTERS
            </h3>
            {hasActiveFilters && (
              <button
                onClick={onReset}
                className="text-xs font-mono text-neutral-500 hover:text-black flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>RESET</span>
              </button>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-2 text-neutral-500 hover:text-black rounded-lg cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Filter Body */}
        <div className="p-5 space-y-7 flex-1">
          {/* Category */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase text-neutral-800">CATEGORY</h4>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onFilterChange({ ...filters, category: null })}
                className={`px-3 py-1.5 text-xs font-mono rounded-lg border cursor-pointer ${
                  filters.category === null
                    ? 'bg-neutral-950 text-white border-neutral-950'
                    : 'bg-neutral-50 text-neutral-700 border-neutral-200'
                }`}
              >
                All
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => onFilterChange({ ...filters, category: cat.slug })}
                  className={`px-3 py-1.5 text-xs font-mono rounded-lg border cursor-pointer ${
                    filters.category === cat.slug
                      ? 'bg-neutral-950 text-white border-neutral-950'
                      : 'bg-neutral-50 text-neutral-700 border-neutral-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase text-neutral-800">SIZE</h4>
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
                  className={`py-2 text-xs font-mono font-bold rounded-lg border cursor-pointer ${
                    filters.size === size
                      ? 'bg-neutral-950 text-white border-neutral-950'
                      : 'bg-neutral-50 text-neutral-700 border-neutral-200'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase text-neutral-800">COLOR</h4>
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
                  className={`flex items-center gap-2 p-2 rounded-lg border text-xs font-mono cursor-pointer ${
                    filters.color === col.value
                      ? 'bg-neutral-950 text-white border-neutral-950'
                      : 'bg-neutral-50 text-neutral-700 border-neutral-200'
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

          {/* Max Price */}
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
              className="w-full accent-neutral-950"
            />
          </div>

          {/* In Stock */}
          <label className="flex items-center gap-3 cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={(e) =>
                onFilterChange({ ...filters, inStockOnly: e.target.checked })
              }
              className="w-4 h-4 rounded accent-neutral-950"
            />
            <span className="font-mono text-xs font-bold uppercase text-neutral-800">
              IN STOCK ONLY
            </span>
          </label>
        </div>

        {/* Footer CTA */}
        <div className="p-5 border-t border-neutral-200 bg-neutral-50">
          <button
            onClick={onClose}
            className="w-full py-3.5 bg-neutral-950 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl shadow-md cursor-pointer"
          >
            SHOW {totalProductsCount} PRODUCTS
          </button>
        </div>

      </div>
    </div>
  );
};
