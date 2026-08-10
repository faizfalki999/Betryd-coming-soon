import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export const HeroBanner: React.FC = () => {
  return (
    <section className="relative w-full h-[85vh] sm:h-[90vh] bg-neutral-950 text-white overflow-hidden select-none flex items-end pb-12 sm:pb-20">
      {/* Background Hero Lookbook Image with Cinematic Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=2000&q=90"
          alt="Betryd Streetwear Drop 01 Hero"
          className="w-full h-full object-cover object-center brightness-85 scale-100 sm:scale-105 animate-pulseSlow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/60" />
      </div>

      {/* Hero Typography & CTAs */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl space-y-4">
          
          {/* Top Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-mono tracking-widest text-neutral-200 uppercase">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>DROP 01 // ARCHIVE COLLECTION LIVE</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-sans font-black tracking-tighter uppercase text-white leading-none">
            BRUTALIST CUTS.<br />
            HEAVYWEIGHT COTTON.
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-neutral-300 font-sans max-w-lg leading-relaxed">
            Engineered unisex streetwear. 480 GSM French Terry fleeces, architectural boxy silhouettes, and artisanal mineral washes.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4">
            <Link
              to="/collections/drop-01"
              className="px-8 py-4 bg-white hover:bg-neutral-200 text-black font-mono text-xs font-bold tracking-widest uppercase rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 group text-center"
            >
              <span>SHOP DROP 01</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/collections/all"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl backdrop-blur-md border border-white/20 transition-all text-center"
            >
              EXPLORE ALL CATEGORIES
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};
