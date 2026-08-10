import React from 'react';
import { Link } from 'react-router-dom';
import { STORY_TILES } from '../../data/collections';

export const StoryTiles: React.FC = () => {
  return (
    <section className="w-full bg-white border-b border-neutral-100 py-6 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Horizontal scrollable row */}
        <div className="flex items-center gap-4 sm:gap-7 overflow-x-auto no-scrollbar pb-2 pt-1">
          {STORY_TILES.map((tile) => (
            <Link
              key={tile.id}
              to={`/collections/${tile.slug}`}
              className="group flex flex-col items-center gap-2 shrink-0 transition-transform active:scale-95"
            >
              {/* Ring wrapper */}
              <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-indigo-500 group-hover:scale-105 transition-transform duration-300">
                <div className="p-0.5 bg-white rounded-full">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-neutral-100">
                    <img
                      src={tile.image}
                      alt={tile.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>

                {tile.isNew && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-neutral-950 text-white font-mono text-[8px] font-bold tracking-wider rounded uppercase">
                    NEW
                  </span>
                )}
              </div>

              {/* Title Tag */}
              <span className="font-mono text-[10px] sm:text-xs font-bold tracking-wider uppercase text-neutral-800 group-hover:text-black transition-colors">
                {tile.title}
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};
