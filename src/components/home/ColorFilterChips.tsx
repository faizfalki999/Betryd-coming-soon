import React from 'react';
import { Link } from 'react-router-dom';
import { COLOR_FILTERS } from '../../data/products';

export const ColorFilterChips: React.FC = () => {
  return (
    <section className="py-12 bg-neutral-50 border-b border-neutral-200 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-widest block mb-1">
              PALETTE FILTER
            </span>
            <h3 className="font-sans text-xl sm:text-2xl font-black uppercase text-neutral-950 tracking-tight">
              SHOP BY COLOR
            </h3>
          </div>

          {/* Swatch Chips */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {COLOR_FILTERS.map((color) => (
              <Link
                key={color.name}
                to={`/collections/all?color=${color.value}`}
                className="flex items-center gap-2.5 px-4 py-2.5 bg-white hover:bg-neutral-950 hover:text-white rounded-xl border border-neutral-300 text-neutral-800 text-xs font-mono font-bold transition-all shadow-xs group"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-neutral-300 shrink-0 group-hover:border-white shadow-xs"
                  style={{ backgroundColor: color.hex }}
                />
                <span className="uppercase">{color.name}</span>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
