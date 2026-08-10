import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../product/ProductCard';

export const LatestDrop: React.FC = () => {
  const dropProducts = PRODUCTS.slice(0, 4);

  return (
    <section className="py-16 sm:py-24 bg-white text-neutral-900 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-neutral-200">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-amber-600 font-bold uppercase tracking-widest mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>FRESH RELEASE // DROP 01</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-sans font-black tracking-tight uppercase text-neutral-950">
              LATEST DROP HIGHLIGHTS
            </h2>
          </div>

          <Link
            to="/collections/drop-01"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-neutral-900 hover:text-black group"
          >
            <span>VIEW COMPLETE DROP</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 4 Product Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {dropProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
};
