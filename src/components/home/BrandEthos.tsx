import React from 'react';
import { ShieldCheck, Truck, Sparkles, RefreshCw } from 'lucide-react';

export const BrandEthos: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-white text-neutral-900 border-b border-neutral-200 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Brand Manifesto Statement */}
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="font-mono text-xs font-bold text-amber-600 uppercase tracking-widest">
            THE BETRYD STANDARD
          </span>
          <h2 className="font-sans text-3xl sm:text-5xl md:text-6xl font-black uppercase text-neutral-950 tracking-tighter leading-tight">
            NOT FAST FASHION.<br />HEAVYWEIGHT ARCHITECTURAL STREETWEAR.
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-sans leading-relaxed max-w-2xl mx-auto pt-2">
            Every Betryd garment is drafted in our creative studio with bespoke heavyweight French Terry, custom garment dyeing, and reinforced construction designed to age with character.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-200/80 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-neutral-950 text-white flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <h4 className="font-mono text-xs font-bold uppercase text-neutral-950 tracking-wider">
              480 GSM HEAVYWEIGHT COTTON
            </h4>
            <p className="text-xs text-neutral-600 font-sans leading-relaxed">
              Ultra-dense, zero-sag French Terry fleece and 290 GSM combed jersey cotton built to last seasons.
            </p>
          </div>

          <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-200/80 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-neutral-950 text-white flex items-center justify-center">
              <Truck className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className="font-mono text-xs font-bold uppercase text-neutral-950 tracking-wider">
              EXPRESS PAKISTAN DELIVERY
            </h4>
            <p className="text-xs text-neutral-600 font-sans leading-relaxed">
              2–4 business days delivery across all major cities with Cash on Delivery (COD) and real-time SMS tracking.
            </p>
          </div>

          <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-200/80 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-neutral-950 text-white flex items-center justify-center">
              <RefreshCw className="w-5 h-5 text-sky-400" />
            </div>
            <h4 className="font-mono text-xs font-bold uppercase text-neutral-950 tracking-wider">
              7-DAY HASSLE-FREE EXCHANGES
            </h4>
            <p className="text-xs text-neutral-600 font-sans leading-relaxed">
              Wrong fit? We arrange doorstep reverse pickup and seamless size exchanges with zero friction.
            </p>
          </div>

          <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-200/80 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-neutral-950 text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-purple-400" />
            </div>
            <h4 className="font-mono text-xs font-bold uppercase text-neutral-950 tracking-wider">
              LIMITED ARTISANAL DROPS
            </h4>
            <p className="text-xs text-neutral-600 font-sans leading-relaxed">
              Strictly limited production runs. Once a capsule drop sells out, it is archived permanently.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
