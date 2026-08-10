import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { COLLECTIONS } from '../../data/collections';

export const CollectionBanners: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-white text-neutral-900 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-neutral-200">
          <div>
            <span className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-widest block mb-1.5">
              CURATED CAPSULES
            </span>
            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tight uppercase text-neutral-950">
              DISCOVER COLLECTIONS
            </h2>
          </div>

          <p className="text-xs font-mono text-neutral-500 max-w-xs">
            Concept-driven streetwear releases designed around specific brutalist aesthetics.
          </p>
        </div>

        {/* Banners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {COLLECTIONS.map((collection) => (
            <Link
              key={collection.id}
              to={`/collections/${collection.slug}`}
              className="group relative aspect-16/10 rounded-2xl overflow-hidden bg-neutral-900 text-white shadow-lg flex flex-col justify-end p-6 sm:p-10 border border-neutral-800"
            >
              {/* Image */}
              <img
                src={collection.bannerImage}
                alt={collection.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-65"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Tag */}
              {collection.badge && (
                <div className="absolute top-6 left-6 z-10">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 text-white font-mono text-[10px] font-bold tracking-widest uppercase rounded-full flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    <span>{collection.badge}</span>
                  </span>
                </div>
              )}

              {/* Content */}
              <div className="relative z-10 space-y-2 max-w-md">
                <span className="font-mono text-xs text-amber-400 font-bold uppercase tracking-widest">
                  {collection.subtitle}
                </span>
                <h3 className="font-sans text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                  {collection.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 line-clamp-2 font-sans">
                  {collection.description}
                </p>
                <div className="pt-2 inline-flex items-center gap-2 font-mono text-xs font-bold text-white uppercase group-hover:underline underline-offset-4">
                  <span>EXPLORE CAPSULE</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};
