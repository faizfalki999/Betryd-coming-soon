import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

const MESSAGES = [
  'FREE EXPRESS SHIPPING ON ALL ORDERS OVER PKR 10,000 ACROSS PAKISTAN',
  'LIMITED RUN DROP 01 // OVERSIZED FLEECES & TACTICAL CARGOS LIVE NOW',
  'USE CODE "BETRYD20" AT CHECKOUT FOR 20% OFF YOUR FIRST ORDER'
];

export const AnnouncementBar: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-neutral-950 text-white text-[11px] font-mono tracking-widest uppercase py-2 px-4 border-b border-neutral-800 transition-all overflow-hidden select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-center text-center relative h-5">
        <div
          key={index}
          className="flex items-center gap-2 animate-fadeIn transition-all duration-300"
        >
          <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
          <span className="truncate">{MESSAGES[index]}</span>
          <Link
            to="/collections/drop-01"
            className="hidden sm:inline-flex items-center gap-1 underline underline-offset-2 hover:text-neutral-300 text-[10px] ml-2"
          >
            <span>SHOP DROP</span>
            <ArrowRight className="w-2.5 h-2.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
