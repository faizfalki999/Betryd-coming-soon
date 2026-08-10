import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../../data/products';

export const CategoryGrid: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-neutral-50 text-neutral-900 border-y border-neutral-200 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="font-mono text-xs font-bold tracking-widest uppercase text-neutral-500">
            SHOP BY SILHOUETTE
          </span>
          <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tight uppercase text-neutral-950">
            CORE CATEGORIES
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/collections/${category.slug}`}
              className="group relative aspect-4/5 sm:aspect-square rounded-2xl overflow-hidden bg-neutral-200 border border-neutral-300/80 shadow-xs flex flex-col justify-end p-5 sm:p-7"
            >
              {/* Background Image */}
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-90 group-hover:brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Foreground Typography */}
              <div className="relative z-10 flex items-end justify-between">
                <div>
                  <span className="font-mono text-[10px] sm:text-xs font-bold text-neutral-300 uppercase tracking-widest block mb-1">
                    {category.itemCount} PIECES
                  </span>
                  <h3 className="font-sans text-lg sm:text-2xl font-black uppercase text-white tracking-tight leading-tight">
                    {category.name}
                  </h3>
                </div>

                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-black flex items-center justify-center group-hover:bg-neutral-950 group-hover:text-white transition-all shadow-md">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};
