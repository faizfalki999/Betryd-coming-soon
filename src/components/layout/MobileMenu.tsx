import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronDown, ChevronRight, Sparkles, User, HelpCircle, FileText } from 'lucide-react';
import { COLOR_FILTERS, CATEGORIES } from '../../data/products';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const [openSection, setOpenSection] = useState<'categories' | 'collections' | 'colors' | null>('categories');

  if (!isOpen) return null;

  const toggleSection = (section: 'categories' | 'collections' | 'colors') => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="fixed inset-0 z-50 flex select-none animate-fadeIn">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-sm bg-white text-neutral-900 h-full flex flex-col justify-between shadow-2xl z-10 overflow-y-auto animate-slideInLeft">
        
        {/* Top Header */}
        <div className="p-5 flex items-center justify-between border-b border-neutral-200">
          <Link to="/" onClick={onClose} className="flex items-center gap-2">
            <span className="font-mono text-xl font-black tracking-widest text-neutral-950 uppercase">
              BETRYD
            </span>
            <span className="text-[10px] font-mono bg-neutral-900 text-white px-2 py-0.5 rounded tracking-widest">
              STUDIO
            </span>
          </Link>

          <button
            onClick={onClose}
            className="p-2 text-neutral-500 hover:text-neutral-950 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Navigation Body */}
        <div className="p-5 flex-1 space-y-6">

          {/* Quick Direct Links */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/collections/all"
              onClick={onClose}
              className="px-4 py-3 bg-neutral-950 text-white text-xs font-mono font-bold tracking-widest uppercase rounded-lg text-center shadow-sm"
            >
              SHOP ALL
            </Link>
            <Link
              to="/collections/drop-01"
              onClick={onClose}
              className="px-4 py-3 bg-neutral-100 text-neutral-950 text-xs font-mono font-bold tracking-widest uppercase rounded-lg text-center flex items-center justify-center gap-1 border border-neutral-200"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>DROP 01</span>
            </Link>
          </div>

          {/* Accordion 1: Categories */}
          <div className="border-b border-neutral-100 pb-3">
            <button
              onClick={() => toggleSection('categories')}
              className="w-full flex items-center justify-between py-2 text-sm font-mono font-bold tracking-wider uppercase text-neutral-950"
            >
              <span>SHOP BY CATEGORY</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'categories' ? 'rotate-180' : ''}`} />
            </button>

            {openSection === 'categories' && (
              <div className="pt-2 pl-2 space-y-2 text-sm text-neutral-700 animate-fadeIn">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/collections/${cat.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between py-1.5 hover:text-black font-medium transition-colors"
                  >
                    <span>{cat.name}</span>
                    <ChevronRight className="w-4 h-4 text-neutral-400" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Accordion 2: Collections */}
          <div className="border-b border-neutral-100 pb-3">
            <button
              onClick={() => toggleSection('collections')}
              className="w-full flex items-center justify-between py-2 text-sm font-mono font-bold tracking-wider uppercase text-neutral-950"
            >
              <span>DISCOVER COLLECTIONS</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'collections' ? 'rotate-180' : ''}`} />
            </button>

            {openSection === 'collections' && (
              <div className="pt-2 pl-2 space-y-2 text-sm text-neutral-700 animate-fadeIn">
                <Link to="/collections/drop-01" onClick={onClose} className="block py-1 hover:text-black font-medium">
                  Drop 01 // Raw Archive
                </Link>
                <Link to="/collections/monochrome" onClick={onClose} className="block py-1 hover:text-black font-medium">
                  Monochrome Monolith Capsule
                </Link>
                <Link to="/collections/acid-wash" onClick={onClose} className="block py-1 hover:text-black font-medium">
                  Acid Dusk Wash Series
                </Link>
                <Link to="/collections/essentials" onClick={onClose} className="block py-1 hover:text-black font-medium">
                  Studio Everyday Essentials
                </Link>
              </div>
            )}
          </div>

          {/* Accordion 3: Colors */}
          <div className="border-b border-neutral-100 pb-3">
            <button
              onClick={() => toggleSection('colors')}
              className="w-full flex items-center justify-between py-2 text-sm font-mono font-bold tracking-wider uppercase text-neutral-950"
            >
              <span>SHOP BY COLOR</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'colors' ? 'rotate-180' : ''}`} />
            </button>

            {openSection === 'colors' && (
              <div className="pt-2 grid grid-cols-2 gap-2 text-xs animate-fadeIn">
                {COLOR_FILTERS.map((col) => (
                  <Link
                    key={col.name}
                    to={`/collections/all?color=${col.value}`}
                    onClick={onClose}
                    className="flex items-center gap-2 p-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-neutral-800"
                  >
                    <span className="w-3.5 h-3.5 rounded-full border border-neutral-300 shrink-0" style={{ backgroundColor: col.hex }} />
                    <span className="truncate">{col.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Editorial & Information links */}
          <div className="space-y-3 pt-2 text-sm text-neutral-600">
            <Link to="/about" onClick={onClose} className="flex items-center gap-2.5 hover:text-neutral-950 py-1">
              <FileText className="w-4 h-4 text-neutral-400" />
              <span>Our Story & Studio Ethos</span>
            </Link>
            <Link to="/account" onClick={onClose} className="flex items-center gap-2.5 hover:text-neutral-950 py-1">
              <User className="w-4 h-4 text-neutral-400" />
              <span>VIP Account & Orders</span>
            </Link>
            <Link to="/faq" onClick={onClose} className="flex items-center gap-2.5 hover:text-neutral-950 py-1">
              <HelpCircle className="w-4 h-4 text-neutral-400" />
              <span>FAQ & Sizing Support</span>
            </Link>
            <Link to="/coming-soon" onClick={onClose} className="flex items-center gap-2.5 text-xs font-mono text-neutral-400 hover:text-neutral-950 py-1">
              <span>✦ 3D Interactive Logo Room</span>
            </Link>
          </div>

        </div>

        {/* Footer Meta */}
        <div className="p-5 border-t border-neutral-200 bg-neutral-50 text-xs text-neutral-500 font-mono flex items-center justify-between">
          <span>CURRENCY: PKR (Rs.)</span>
          <span>PAKISTAN EXPRESS</span>
        </div>

      </div>
    </div>
  );
};
