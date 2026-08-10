import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { COLOR_FILTERS } from '../../data/products';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      onMouseLeave={onClose}
      className="absolute top-full left-0 w-full bg-white text-neutral-900 border-b border-neutral-200 shadow-2xl z-50 animate-fadeIn select-none"
    >
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-5 gap-8">
        
        {/* Column 1: Tops */}
        <div>
          <h4 className="text-xs font-mono font-bold tracking-widest text-neutral-900 uppercase mb-4 pb-2 border-b border-neutral-100 flex items-center gap-1.5">
            <span>TOPS & OUTERWEAR</span>
          </h4>
          <ul className="space-y-2.5 text-sm text-neutral-600">
            <li>
              <Link to="/collections/hoodies" onClick={onClose} className="hover:text-neutral-950 font-medium transition-colors block">
                Heavyweight Hoodies (480 GSM)
              </Link>
            </li>
            <li>
              <Link to="/collections/t-shirts" onClick={onClose} className="hover:text-neutral-950 font-medium transition-colors block">
                Boxy Graphic Tees
              </Link>
            </li>
            <li>
              <Link to="/collections/jackets" onClick={onClose} className="hover:text-neutral-950 font-medium transition-colors block">
                Canvas Workwear Jackets
              </Link>
            </li>
            <li>
              <Link to="/collections/acid-wash" onClick={onClose} className="hover:text-neutral-950 font-medium transition-colors block">
                Acid Wash & Sunfaded
              </Link>
            </li>
            <li>
              <Link to="/collections/all" onClick={onClose} className="text-xs font-mono text-neutral-400 hover:text-neutral-900 transition-colors inline-flex items-center gap-1 mt-2">
                <span>VIEW ALL TOPS</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 2: Bottoms */}
        <div>
          <h4 className="text-xs font-mono font-bold tracking-widest text-neutral-900 uppercase mb-4 pb-2 border-b border-neutral-100">
            BOTTOMS
          </h4>
          <ul className="space-y-2.5 text-sm text-neutral-600">
            <li>
              <Link to="/collections/bottoms" onClick={onClose} className="hover:text-neutral-950 font-medium transition-colors block">
                Tactical Parachute Cargos
              </Link>
            </li>
            <li>
              <Link to="/collections/bottoms" onClick={onClose} className="hover:text-neutral-950 font-medium transition-colors block">
                Flared Terry Sweatpants
              </Link>
            </li>
            <li>
              <Link to="/collections/bottoms" onClick={onClose} className="hover:text-neutral-950 font-medium transition-colors block">
                Relaxed Carpenter Pants
              </Link>
            </li>
            <li>
              <Link to="/collections/all" onClick={onClose} className="text-xs font-mono text-neutral-400 hover:text-neutral-900 transition-colors inline-flex items-center gap-1 mt-2">
                <span>VIEW ALL BOTTOMS</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Accessories & Caps */}
        <div>
          <h4 className="text-xs font-mono font-bold tracking-widest text-neutral-900 uppercase mb-4 pb-2 border-b border-neutral-100">
            HEADWEAR & GEAR
          </h4>
          <ul className="space-y-2.5 text-sm text-neutral-600">
            <li>
              <Link to="/collections/caps" onClick={onClose} className="hover:text-neutral-950 font-medium transition-colors block">
                Distressed Trucker Caps
              </Link>
            </li>
            <li>
              <Link to="/collections/accessories" onClick={onClose} className="hover:text-neutral-950 font-medium transition-colors block">
                Tactical Crossbody Slings
              </Link>
            </li>
            <li>
              <Link to="/collections/accessories" onClick={onClose} className="hover:text-neutral-950 font-medium transition-colors block">
                Studio Heavy Canvas Totes
              </Link>
            </li>
            <li>
              <Link to="/collections/all" onClick={onClose} className="text-xs font-mono text-neutral-400 hover:text-neutral-900 transition-colors inline-flex items-center gap-1 mt-2">
                <span>VIEW ALL ACCESSORIES</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Shop By Color */}
        <div>
          <h4 className="text-xs font-mono font-bold tracking-widest text-neutral-900 uppercase mb-4 pb-2 border-b border-neutral-100">
            SHOP BY PALETTE
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {COLOR_FILTERS.map((color) => (
              <Link
                key={color.name}
                to={`/collections/all?color=${color.value}`}
                onClick={onClose}
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-neutral-100 transition-colors text-neutral-700 font-medium"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-neutral-300 shrink-0 shadow-xs"
                  style={{ backgroundColor: color.hex }}
                />
                <span className="truncate">{color.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Column 5: Featured Editorial Campaign */}
        <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-200/80 flex flex-col justify-between group overflow-hidden">
          <div className="relative aspect-4/3 rounded-lg overflow-hidden mb-3">
            <img
              src="https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=600&q=85"
              alt="Drop 01 Raw Archive"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <span className="absolute top-2 left-2 px-2 py-0.5 bg-neutral-950 text-white font-mono text-[9px] tracking-widest uppercase rounded">
              LIMITED RUN
            </span>
          </div>

          <div>
            <div className="flex items-center gap-1 text-[10px] font-mono text-amber-600 font-semibold tracking-wider mb-1">
              <Sparkles className="w-3 h-3" />
              <span>EDITORIAL LOOKBOOK</span>
            </div>
            <h5 className="font-serif font-bold text-neutral-950 text-base leading-tight mb-1">
              DROP 01 // ARCHIVE
            </h5>
            <Link
              to="/collections/drop-01"
              onClick={onClose}
              className="font-mono text-xs text-neutral-900 hover:text-black font-semibold inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform"
            >
              <span>EXPLORE CAPSULE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
