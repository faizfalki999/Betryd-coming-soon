import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, ChevronDown, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { MegaMenu } from './MegaMenu';
import { MobileMenu } from './MobileMenu';

export const Navbar: React.FC = () => {
  const { totalItems, setIsCartOpen, setIsSearchOpen } = useCart();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 left-0 w-full z-40 bg-white/95 backdrop-blur-md transition-all duration-300 select-none ${
          isScrolled ? 'border-b border-neutral-200/80 shadow-xs py-3' : 'border-b border-neutral-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Left: Mobile Hamburger & Desktop Navigation Links */}
          <div className="flex items-center gap-6">
            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-neutral-900 hover:text-neutral-600 transition-colors -ml-2"
              aria-label="Open mobile navigation"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-7 text-xs font-mono font-bold tracking-widest uppercase text-neutral-800">
              <Link
                to="/collections/drop-01"
                className="hover:text-black transition-colors flex items-center gap-1 text-neutral-950 font-black"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-spin-slow" />
                <span>DROP 01</span>
              </Link>

              {/* Collections with MegaMenu Hover Trigger */}
              <div
                className="relative py-2"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
              >
                <button
                  onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                  className="hover:text-black transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>COLLECTIONS</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>

              <Link to="/collections/hoodies" className="hover:text-black transition-colors">
                HOODIES
              </Link>
              <Link to="/collections/t-shirts" className="hover:text-black transition-colors">
                TEES
              </Link>
              <Link to="/collections/bottoms" className="hover:text-black transition-colors">
                BOTTOMS
              </Link>
              <Link to="/collections/accessories" className="hover:text-black transition-colors">
                ACCESSORIES
              </Link>
              <Link to="/about" className="text-neutral-500 hover:text-black transition-colors">
                LOOKBOOK
              </Link>
            </nav>
          </div>

          {/* Center: Brand Wordmark */}
          <div className="flex items-center justify-center">
            <Link to="/" className="group flex items-center gap-2">
              <span className="font-mono text-2xl sm:text-3xl font-black tracking-widest text-neutral-950 uppercase group-hover:opacity-80 transition-opacity">
                BETRYD
              </span>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-neutral-900 group-hover:scale-150 transition-transform" />
            </Link>
          </div>

          {/* Right: Actions (Search, Account, Cart) */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-neutral-800 hover:text-black transition-colors rounded-full hover:bg-neutral-100"
              aria-label="Open search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Account Icon */}
            <Link
              to="/account"
              className="hidden sm:inline-flex p-2 text-neutral-800 hover:text-black transition-colors rounded-full hover:bg-neutral-100"
              aria-label="My Account"
            >
              <User className="w-5 h-5" />
            </Link>

            {/* Cart Drawer Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-neutral-900 hover:text-black transition-colors rounded-full hover:bg-neutral-100 flex items-center gap-1.5"
              aria-label={`Shopping bag containing ${totalItems} items`}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 bg-neutral-950 text-white text-[10px] font-mono font-bold rounded-full flex items-center justify-center px-1 shadow-md animate-scaleIn">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

        </div>

        {/* Desktop Mega Menu Dropdown */}
        <MegaMenu
          isOpen={isMegaMenuOpen}
          onClose={() => setIsMegaMenuOpen(false)}
        />
      </header>

      {/* Mobile Drawer Navigation */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
};
