import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

export const About: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-white text-neutral-900 select-none pb-24">
      {/* Editorial Header */}
      <div className="relative bg-neutral-950 text-white py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=85"
            alt="Betryd Lookbook Studio"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="font-mono text-xs font-bold tracking-widest uppercase text-amber-400">
            STUDIO MANIFESTO // EST. 2026
          </span>
          <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white">
            THE ARCHITECTURE OF UNISEX STREETWEAR.
          </h1>
          <p className="text-neutral-300 text-sm sm:text-base max-w-2xl mx-auto font-sans leading-relaxed">
            Betryd was founded as an antidote to disposable fast fashion. We create heavyweight garments with sculptural cuts, artisanal dye washes, and industrial hardware.
          </p>
        </div>
      </div>

      {/* Story Narrative Sections */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-16">
        
        {/* Paragraph 1 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 space-y-4">
            <span className="font-mono text-xs font-bold text-neutral-400 uppercase tracking-widest">
              01 // ORIGIN
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-black uppercase text-neutral-950">
              BORN IN PAKISTAN. CRAFTED FOR THE GLOBE.
            </h2>
            <p className="text-sm text-neutral-600 font-sans leading-relaxed">
              Pakistan is globally celebrated for producing some of the world's most luxurious cotton yarn. Betryd brings that heritage into cutting-edge brutalist streetwear—sourcing premium 480 GSM French Terry and heavy compact jerseys directly from local artisanal mills.
            </p>
          </div>
          <div className="md:col-span-6 aspect-4/3 bg-neutral-100 rounded-2xl overflow-hidden shadow-md">
            <img
              src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=85"
              alt="Raw Terry Cotton"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Paragraph 2 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 md:order-2 space-y-4">
            <span className="font-mono text-xs font-bold text-neutral-400 uppercase tracking-widest">
              02 // SILHOUETTE
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-black uppercase text-neutral-950">
              INTENTIONAL BOXY CUTS.
            </h2>
            <p className="text-sm text-neutral-600 font-sans leading-relaxed">
              Our patterns are drafted from scratch with exaggerated dropped shoulders, tight double-layered crew collars that never sag, and structured parachute leg openings designed to stack naturally over chunky footwear.
            </p>
          </div>
          <div className="md:col-span-6 md:order-1 aspect-4/3 bg-neutral-100 rounded-2xl overflow-hidden shadow-md">
            <img
              src="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=85"
              alt="Parachute Cargos Cut"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Paragraph 3 */}
        <div className="p-8 sm:p-12 bg-neutral-950 text-white rounded-3xl text-center space-y-6 shadow-xl">
          <Sparkles className="w-8 h-8 text-amber-400 mx-auto" />
          <h3 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tight">
            JOIN DROP 01 TODAY
          </h3>
          <p className="text-neutral-400 text-sm max-w-lg mx-auto font-sans leading-relaxed">
            Limited production run. Once a drop sells out, it will never be reprinted.
          </p>
          <Link
            to="/collections/drop-01"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-mono text-xs font-bold tracking-widest uppercase rounded-xl hover:bg-neutral-200 transition-all shadow-lg"
          >
            <span>DISCOVER DROP 01</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
};
