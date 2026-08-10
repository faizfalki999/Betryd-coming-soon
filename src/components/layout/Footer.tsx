import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { sounds } from '../../utils/audio';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    sounds.playModalOpenSound();
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-800 pt-16 pb-12 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter & Studio Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-neutral-800">
          
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-xs tracking-widest uppercase text-neutral-400">
                BETRYD ARCHIVE VIP
              </span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white max-w-md">
              Unlock Early Access To Next Limited Drop.
            </h3>
            <p className="text-neutral-400 text-sm max-w-md leading-relaxed font-sans">
              Sign up for the Betryd VIP newsletter to receive private drop links 15 minutes before public release and an instant 20% discount code.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            {subscribed ? (
              <div className="p-4 bg-neutral-900 border border-neutral-700 rounded-xl text-emerald-400 font-mono text-xs flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>You're on the VIP list! Use code "BETRYD20" at checkout.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="px-4 py-3.5 bg-neutral-900 border border-neutral-700 rounded-xl text-white text-sm placeholder:text-neutral-500 focus:outline-none focus:border-white transition-colors flex-1"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-white hover:bg-neutral-200 text-black font-mono text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group whitespace-nowrap"
                >
                  <span>JOIN ARCHIVE</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
            <p className="text-[11px] text-neutral-500 mt-2 font-mono">
              Unsubscribe anytime. Zero spam policy.
            </p>
          </div>

        </div>

        {/* Middle Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-neutral-800 text-xs font-mono">
          
          {/* Col 1: Shop */}
          <div className="space-y-3">
            <h4 className="font-bold tracking-widest text-neutral-200 uppercase">COLLECTIONS</h4>
            <ul className="space-y-2 text-neutral-400">
              <li><Link to="/collections/drop-01" className="hover:text-white transition-colors">Drop 01 // Raw</Link></li>
              <li><Link to="/collections/hoodies" className="hover:text-white transition-colors">Heavyweight Hoodies</Link></li>
              <li><Link to="/collections/t-shirts" className="hover:text-white transition-colors">Boxy Oversized Tees</Link></li>
              <li><Link to="/collections/bottoms" className="hover:text-white transition-colors">Parachute Cargos</Link></li>
              <li><Link to="/collections/jackets" className="hover:text-white transition-colors">Workwear Outerwear</Link></li>
              <li><Link to="/collections/accessories" className="hover:text-white transition-colors">Headwear & Gear</Link></li>
            </ul>
          </div>

          {/* Col 2: Customer Support */}
          <div className="space-y-3">
            <h4 className="font-bold tracking-widest text-neutral-200 uppercase">CLIENT CARE</h4>
            <ul className="space-y-2 text-neutral-400">
              <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping & Delivery</Link></li>
              <li><Link to="/returns" className="hover:text-white transition-colors">7-Day Exchanges & Returns</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">Sizing & FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Track Order</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Studio</Link></li>
            </ul>
          </div>

          {/* Col 3: Brand & Studio */}
          <div className="space-y-3">
            <h4 className="font-bold tracking-widest text-neutral-200 uppercase">STUDIO ETHOS</h4>
            <ul className="space-y-2 text-neutral-400">
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Architectural Lookbook</Link></li>
              <li><Link to="/coming-soon" className="hover:text-white transition-colors text-amber-400 flex items-center gap-1"><Sparkles className="w-3 h-3"/> 3D Logo Room</Link></li>
              <li><Link to="/account" className="hover:text-white transition-colors">VIP Account Portal</Link></li>
            </ul>
          </div>

          {/* Col 4: Studio Coordinates */}
          <div className="space-y-3">
            <h4 className="font-bold tracking-widest text-neutral-200 uppercase">LOCATION</h4>
            <p className="text-neutral-400 leading-relaxed font-sans text-xs">
              Betryd Creative Studio<br />
              Rawalpindi / Islamabad, Pakistan<br />
              care@betryd.com
            </p>
            <div className="pt-2 flex items-center gap-3 text-neutral-400">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                INSTAGRAM
              </a>
              <span>•</span>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                TIKTOK
              </a>
              <span>•</span>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                X / TWITTER
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Payment Badges */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            © 2026 BETRYD STUDIO. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-3 text-[10px] tracking-wider text-neutral-400 uppercase">
            <span>CASH ON DELIVERY (COD)</span>
            <span>•</span>
            <span>VISA / MASTERCARD</span>
            <span>•</span>
            <span>JAZZCASH / EASYPAISA</span>
          </div>

          <div className="flex items-center gap-2">
            <span>PAKISTAN (PKR Rs.)</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
