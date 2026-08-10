import React, { useState, useEffect } from 'react';
import { Package, Heart, MapPin, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { formatPKR } from '../utils/currency';

export const Account: React.FC = () => {
  const { wishlist } = useCart();
  const [tab, setTab] = useState<'orders' | 'wishlist' | 'addresses' | 'login'>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoggedIn(true);
    setTab('orders');
  };

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="w-full bg-white text-neutral-900 select-none pb-24">
      {/* Top Banner */}
      <div className="bg-neutral-50 border-b border-neutral-200 py-12 text-center space-y-2">
        <span className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-widest">
          STUDIO MEMBERSHIP
        </span>
        <h1 className="font-sans text-3xl sm:text-5xl font-black uppercase text-neutral-950 tracking-tight">
          BETRYD VIP ACCOUNT
        </h1>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10">
        {!isLoggedIn ? (
          /* Login Form */
          <div className="max-w-md mx-auto bg-neutral-50 p-8 rounded-2xl border border-neutral-200 shadow-sm space-y-6">
            <div className="text-center space-y-1">
              <h3 className="font-sans text-xl font-bold uppercase text-neutral-950">
                VIP MEMBER LOGIN
              </h3>
              <p className="text-xs text-neutral-500 font-sans">
                Access order tracking, early drop access, and saved fits.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-neutral-800 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vip@betryd.com"
                  className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-xl text-xs font-mono focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase text-neutral-800 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-xl text-xs font-mono focus:outline-none focus:border-black"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-neutral-950 hover:bg-neutral-800 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>SIGN IN TO VIP PORTAL</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="text-center">
              <button
                onClick={() => {
                  setEmail('vip@betryd.com');
                  setIsLoggedIn(true);
                  setTab('orders');
                }}
                className="text-xs font-mono text-neutral-500 hover:text-black underline underline-offset-4 cursor-pointer"
              >
                Or sign in as Demo VIP Guest →
              </button>
            </div>
          </div>
        ) : (
          /* Logged In Dashboard */
          <div className="space-y-8">
            {/* User Greeting Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-neutral-950 text-white rounded-2xl">
              <div>
                <span className="font-mono text-xs text-amber-400 font-bold uppercase tracking-widest">
                  VIP TIER 1 ARCHIVIST
                </span>
                <h3 className="font-sans text-xl font-bold uppercase text-white">
                  Welcome Back, {email.split('@')[0]}
                </h3>
              </div>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-mono text-xs uppercase rounded-xl self-start sm:self-auto cursor-pointer"
              >
                Sign Out
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-2 border-b border-neutral-200 pb-3 font-mono text-xs font-bold uppercase overflow-x-auto">
              <button
                onClick={() => setTab('orders')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all cursor-pointer ${
                  tab === 'orders' ? 'bg-neutral-950 text-white' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <Package className="w-4 h-4" />
                <span>Orders & Tracking</span>
              </button>
              <button
                onClick={() => setTab('wishlist')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all cursor-pointer ${
                  tab === 'wishlist' ? 'bg-neutral-950 text-white' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <Heart className="w-4 h-4" />
                <span>Saved Wishlist ({wishlist.length})</span>
              </button>
              <button
                onClick={() => setTab('addresses')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all cursor-pointer ${
                  tab === 'addresses' ? 'bg-neutral-950 text-white' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <MapPin className="w-4 h-4" />
                <span>Addresses</span>
              </button>
            </div>

            {/* Tab Contents */}
            {tab === 'orders' && (
              <div className="space-y-4">
                <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-200 space-y-4">
                  <div className="flex items-center justify-between border-b border-neutral-200 pb-3 font-mono text-xs">
                    <div>
                      <span className="text-neutral-500">ORDER #BTR-9428</span>
                      <div className="font-bold text-neutral-950 mt-0.5">Aug 2026 • 2 Items</div>
                    </div>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-bold rounded-full">
                      DISPATCHED (TRAX 948271)
                    </span>
                  </div>

                  <div className="text-xs font-mono text-neutral-700 space-y-1">
                    <p>• WILDLOOM HEAVYWEIGHT HOODIE // OBSIDIAN (L) — {formatPKR(13900)}</p>
                    <p>• TACTICAL PARACHUTE CARGOS // OLIVE (M) — {formatPKR(14500)}</p>
                  </div>

                  <div className="flex items-center justify-between font-mono text-xs pt-2 border-t border-neutral-200">
                    <span className="font-bold text-neutral-950">TOTAL: {formatPKR(28400)} (COD)</span>
                    <span className="text-neutral-500">Estimated Delivery: 2 Days</span>
                  </div>
                </div>
              </div>
            )}

            {tab === 'wishlist' && (
              <div>
                {wishlistedProducts.length === 0 ? (
                  <p className="text-center py-12 font-mono text-xs text-neutral-500 uppercase">
                    Your wishlist is empty. Explore drops to save items.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {wishlistedProducts.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'addresses' && (
              <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-200 space-y-2 text-xs font-mono text-neutral-700">
                <span className="font-bold text-neutral-950 block uppercase">DEFAULT SHIPPING ADDRESS (PAKISTAN)</span>
                <p>Faiz Studio</p>
                <p>House 42, Sector F-7/2</p>
                <p>Islamabad, 44000, Pakistan</p>
                <p>Phone: +92 300 0000000</p>
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
};
