import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { COLLECTIONS } from '../data/collections';
import { ProductCard } from '../components/product/ProductCard';
import { FilterSidebar } from '../components/product/FilterSidebar';
import type { FilterState } from '../components/product/FilterSidebar';
import { MobileFilterDrawer } from '../components/product/MobileFilterDrawer';
import { SortDropdown } from '../components/product/SortDropdown';
import type { SortOption } from '../components/product/SortDropdown';

export const Collection: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();
  const colorQuery = searchParams.get('color');

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [displayCount, setDisplayCount] = useState(12);

  // Initialize filter state
  const [filters, setFilters] = useState<FilterState>({
    category: slug && slug !== 'all' && CATEGORIES.some((c) => c.slug === slug) ? slug : null,
    size: null,
    color: colorQuery || null,
    maxPrice: 25000,
    inStockOnly: false
  });

  // Sync category if URL slug changes
  useEffect(() => {
    window.scrollTo(0, 0);
    if (slug && slug !== 'all' && CATEGORIES.some((c) => c.slug === slug)) {
      setFilters((prev) => ({ ...prev, category: slug }));
    } else {
      setFilters((prev) => ({ ...prev, category: null }));
    }
  }, [slug]);

  // Sync color query parameter if changed
  useEffect(() => {
    if (colorQuery) {
      setFilters((prev) => ({ ...prev, color: colorQuery }));
    }
  }, [colorQuery]);

  // Determine collection / category title & meta description
  const collectionMeta = useMemo(() => {
    if (!slug || slug === 'all') {
      return {
        title: 'ALL STREETWEAR PIECES',
        subtitle: 'Complete Studio Catalog',
        description: 'Heavyweight organic cotton tees, 480 GSM hoodies, parachute cargos, and limited accessories.'
      };
    }

    const matchedCategory = CATEGORIES.find((c) => c.slug === slug);
    if (matchedCategory) {
      return {
        title: matchedCategory.name.toUpperCase(),
        subtitle: 'Streetwear Category',
        description: `Explore our limited unisex ${matchedCategory.name.toLowerCase()} crafted for architectural silhouette and durability.`
      };
    }

    const matchedCollection = COLLECTIONS.find((c) => c.slug === slug);
    if (matchedCollection) {
      return {
        title: matchedCollection.title,
        subtitle: matchedCollection.subtitle,
        description: matchedCollection.description
      };
    }

    return {
      title: slug.toUpperCase().replace('-', ' '),
      subtitle: 'Archive Capsule',
      description: 'Exclusive streetwear drop engineered in Pakistan.'
    };
  }, [slug]);

  // Filter & Sort Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Check collection match if slug is a collection
      if (slug && slug !== 'all' && COLLECTIONS.some((c) => c.slug === slug)) {
        if (product.collection !== slug) return false;
      }

      // Check category filter
      if (filters.category && product.category !== filters.category) {
        return false;
      }

      // Check size filter
      if (filters.size && !product.sizes.includes(filters.size as any)) {
        return false;
      }

      // Check color filter
      if (filters.color) {
        const hasColor = product.colors.some((c) =>
          c.name.toLowerCase().includes(filters.color!.toLowerCase())
        );
        if (!hasColor) return false;
      }

      // Check max price
      const price = product.salePrice || product.price;
      if (price > filters.maxPrice) {
        return false;
      }

      // Check in stock
      if (filters.inStockOnly && !product.inStock) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      const priceA = a.salePrice || a.price;
      const priceB = b.salePrice || b.price;

      if (sortOption === 'price-asc') return priceA - priceB;
      if (sortOption === 'price-desc') return priceB - priceA;
      if (sortOption === 'newest') return (b.isNewDrop ? 1 : 0) - (a.isNewDrop ? 1 : 0);
      return 0; // featured default
    });
  }, [slug, filters, sortOption]);

  const hasActiveFilters = Boolean(
    filters.category ||
    filters.size ||
    filters.color ||
    filters.maxPrice < 25000 ||
    filters.inStockOnly
  );

  const resetFilters = () => {
    setFilters({
      category: null,
      size: null,
      color: null,
      maxPrice: 25000,
      inStockOnly: false
    });
  };

  const visibleProducts = filteredProducts.slice(0, displayCount);

  return (
    <div className="w-full bg-white text-neutral-900 select-none pb-24">
      {/* Top Banner Header */}
      <div className="bg-neutral-50 border-b border-neutral-200 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          
          <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
            <Link to="/" className="hover:text-black transition-colors">HOME</Link>
            <span>/</span>
            <span className="text-neutral-950 font-bold uppercase">{collectionMeta.title}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold text-amber-600 uppercase tracking-widest block mb-1">
                {collectionMeta.subtitle}
              </span>
              <h1 className="font-sans text-3xl sm:text-5xl font-black uppercase text-neutral-950 tracking-tight">
                {collectionMeta.title}
              </h1>
            </div>

            <p className="text-xs sm:text-sm text-neutral-600 max-w-md font-sans">
              {collectionMeta.description}
            </p>
          </div>

        </div>
      </div>

      {/* Main Catalog Viewport */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Actions Bar (Count, Mobile Filter Toggle, Sort) */}
        <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-neutral-200">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-neutral-500 uppercase">
              SHOWING <strong className="text-neutral-950">{filteredProducts.length}</strong> PIECES
            </span>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-1.5 px-3.5 py-2 bg-neutral-950 text-white rounded-xl text-xs font-mono font-bold tracking-wider uppercase shadow-sm cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>FILTERS {hasActiveFilters ? '• ACTIVE' : ''}</span>
            </button>
          </div>

          <SortDropdown value={sortOption} onChange={setSortOption} />
        </div>

        {/* Catalog Body: Sidebar + Products Grid */}
        <div className="flex items-start gap-10">
          
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block">
            <FilterSidebar
              filters={filters}
              onFilterChange={setFilters}
              onReset={resetFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </div>

          {/* Product Grid */}
          <div className="flex-1 w-full">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 space-y-4 bg-neutral-50 rounded-2xl border border-neutral-200">
                <p className="font-mono text-sm text-neutral-500 uppercase">
                  NO PRODUCTS MATCH THE SELECTED CRITERIA
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-3 bg-neutral-950 text-white text-xs font-mono font-bold tracking-widest uppercase rounded-xl shadow-md cursor-pointer"
                >
                  RESET ALL FILTERS
                </button>
              </div>
            ) : (
              <div className="space-y-12">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                  {visibleProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Load More Button */}
                {displayCount < filteredProducts.length && (
                  <div className="text-center pt-8">
                    <button
                      onClick={() => setDisplayCount((prev) => prev + 8)}
                      className="px-8 py-3.5 bg-neutral-100 hover:bg-neutral-950 hover:text-white text-neutral-900 font-mono text-xs font-bold tracking-widest uppercase rounded-xl border border-neutral-300 transition-all shadow-xs cursor-pointer"
                    >
                      LOAD MORE PRODUCTS ({filteredProducts.length - displayCount} REMAINING)
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Mobile Filter Drawer */}
      <MobileFilterDrawer
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        filters={filters}
        onFilterChange={setFilters}
        onReset={resetFilters}
        hasActiveFilters={hasActiveFilters}
        totalProductsCount={filteredProducts.length}
      />
    </div>
  );
};
