import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, TrendingUp, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';
import type { Product } from '../../data/products';
import { formatPKR } from '../../utils/currency';

const POPULAR_SEARCHES = ['Hoodie', 'Acid Wash', 'Parachute Cargo', 'Tee', 'Trucker Cap', 'Monochrome'];

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen } = useCart();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase();
    const filtered = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q)
    );
    setResults(filtered);
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white/95 backdrop-blur-md select-none animate-fadeIn">
      {/* Search Header Bar */}
      <div className="max-w-4xl w-full mx-auto p-4 sm:p-6 border-b border-neutral-200">
        <div className="flex items-center justify-between gap-4">
          
          <div className="flex-1 flex items-center gap-3">
            <Search className="w-6 h-6 text-neutral-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search heavyweight hoodies, boxy tees, cargos..."
              className="w-full bg-transparent text-lg sm:text-2xl font-mono font-bold text-neutral-950 placeholder:text-neutral-300 focus:outline-none uppercase"
            />
          </div>

          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-2 text-neutral-400 hover:text-black rounded-lg transition-colors shrink-0 cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-6 h-6" />
          </button>

        </div>

        {/* Popular searches chips when empty */}
        {!query && (
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-neutral-100">
            <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-neutral-400 uppercase mr-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>POPULAR:</span>
            </div>
            {POPULAR_SEARCHES.map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                className="px-3 py-1 bg-neutral-100 hover:bg-neutral-950 hover:text-white rounded-full text-xs font-mono text-neutral-700 transition-colors cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Search Results Area */}
      <div className="flex-1 overflow-y-auto max-w-4xl w-full mx-auto p-4 sm:p-6">
        {query && results.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <p className="font-mono text-sm text-neutral-500 uppercase">
              NO PRODUCTS FOUND FOR "{query}"
            </p>
            <Link
              to="/collections/all"
              onClick={() => setIsSearchOpen(false)}
              className="inline-flex items-center gap-1 text-xs font-mono font-bold text-neutral-900 underline underline-offset-4"
            >
              <span>BROWSE COMPLETE CATALOG</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {results.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.slug}`}
                onClick={() => setIsSearchOpen(false)}
                className="group flex gap-3 p-3 bg-neutral-50 hover:bg-neutral-100 rounded-xl border border-neutral-200/60 transition-colors"
              >
                <div className="w-16 h-20 bg-neutral-200 rounded-lg overflow-hidden shrink-0">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <h4 className="font-mono text-xs font-bold text-neutral-950 uppercase line-clamp-1">
                    {product.name}
                  </h4>
                  <span className="text-[10px] font-mono text-neutral-400 uppercase mt-0.5">
                    {product.category}
                  </span>
                  <div className="font-mono text-xs font-bold text-neutral-900 mt-1">
                    {formatPKR(product.salePrice || product.price)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
