import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, ArrowRight, Truck, Tag, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { CartItemRow } from './CartItemRow';
import { formatPKR } from '../../utils/currency';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../product/ProductCard';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    freeShippingThreshold,
    amountToFreeShipping,
    isFreeShipping,
    promoCode,
    discountAmount,
    applyPromoCode,
    removePromoCode
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ success: boolean; text: string } | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput) return;
    const res = applyPromoCode(promoInput);
    setPromoMessage({ success: res.success, text: res.message });
    if (res.success) setPromoInput('');
  };

  const handleMockCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
    }, 1200);
  };

  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const suggestedProducts = PRODUCTS.slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 flex justify-end select-none animate-fadeIn">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => {
          setIsCartOpen(false);
          setCheckoutComplete(false);
        }}
      />

      {/* Slide-out Drawer Panel */}
      <div className="relative w-full max-w-md bg-white text-neutral-900 h-full flex flex-col justify-between shadow-2xl z-10 overflow-hidden animate-slideInRight">
        
        {/* Drawer Header */}
        <div className="p-5 flex items-center justify-between border-b border-neutral-200 bg-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-neutral-950" />
            <h3 className="font-mono text-sm font-bold tracking-widest uppercase text-neutral-950">
              YOUR BAG ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h3>
          </div>

          <button
            onClick={() => {
              setIsCartOpen(false);
              setCheckoutComplete(false);
            }}
            className="p-2 text-neutral-500 hover:text-black rounded-lg transition-colors"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="px-5 py-3 bg-neutral-50 border-b border-neutral-200">
          <div className="flex items-center justify-between text-xs font-mono mb-1.5">
            <div className="flex items-center gap-1.5 text-neutral-800">
              <Truck className="w-3.5 h-3.5 text-neutral-950" />
              {isFreeShipping ? (
                <span className="text-emerald-600 font-bold">YOU UNLOCKED FREE EXPRESS SHIPPING!</span>
              ) : (
                <span>
                  ADD <strong className="text-neutral-950">{formatPKR(amountToFreeShipping)}</strong> FOR FREE SHIPPING
                </span>
              )}
            </div>
            <span className="font-bold text-neutral-600">{progressPercent}%</span>
          </div>

          <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-neutral-950 transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Drawer Content */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          
          {checkoutComplete ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                <Sparkles className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-serif font-bold text-neutral-950">
                Order Placed Successfully!
              </h4>
              <p className="text-xs text-neutral-600 font-sans max-w-xs mx-auto">
                Thank you for ordering with Betryd Studio. Your order confirmation & tracking link will be sent via SMS/Email.
              </p>
              <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 text-xs font-mono text-neutral-700">
                PAYMENT METHOD: CASH ON DELIVERY (COD)
              </div>
              <button
                onClick={() => {
                  setCheckoutComplete(false);
                  setIsCartOpen(false);
                }}
                className="px-6 py-3 bg-neutral-950 text-white font-mono text-xs tracking-widest uppercase rounded-xl"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          ) : cart.length === 0 ? (
            /* Empty Bag State */
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-neutral-100 text-neutral-400 rounded-full flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-mono text-sm font-bold tracking-wider uppercase text-neutral-950">
                YOUR BAG IS EMPTY
              </h4>
              <p className="text-xs text-neutral-500 font-sans max-w-xs mx-auto">
                Discover our latest drop of heavyweight hoodies, boxy tees, and parachute cargos.
              </p>
              <Link
                to="/collections/all"
                onClick={() => setIsCartOpen(false)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-950 text-white text-xs font-mono font-bold tracking-widest uppercase rounded-xl shadow-md hover:bg-neutral-800 transition-all"
              >
                <span>EXPLORE ALL DROPS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              {/* Suggestions */}
              <div className="pt-8 text-left border-t border-neutral-100">
                <h5 className="font-mono text-[11px] font-bold tracking-widest text-neutral-500 uppercase mb-3">
                  TRENDING NOW
                </h5>
                <div className="grid grid-cols-2 gap-3">
                  {suggestedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Cart Items List */
            <div>
              <div className="divide-y divide-neutral-100">
                {cart.map((item) => (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    onUpdateQty={updateQuantity}
                    onRemove={removeFromCart}
                    onCloseDrawer={() => setIsCartOpen(false)}
                  />
                ))}
              </div>

              {/* Promo Code Input */}
              <div className="pt-4 border-t border-neutral-200">
                {promoCode ? (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2 text-emerald-800">
                      <Tag className="w-3.5 h-3.5" />
                      <span>PROMO "{promoCode}" APPLIED (-{formatPKR(discountAmount)})</span>
                    </div>
                    <button
                      onClick={removePromoCode}
                      className="text-neutral-400 hover:text-rose-600 font-bold"
                    >
                      REMOVE
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCode} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="PROMO CODE (e.g. BETRYD20)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-lg text-xs font-mono uppercase flex-1 focus:outline-none focus:border-black"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-neutral-900 hover:bg-black text-white text-xs font-mono font-bold tracking-wider uppercase rounded-lg"
                    >
                      APPLY
                    </button>
                  </form>
                )}
                {promoMessage && (
                  <p className={`text-[11px] font-mono mt-1.5 ${promoMessage.success ? 'text-emerald-600' : 'text-rose-500'}`}>
                    {promoMessage.text}
                  </p>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Footer Checkout Summary */}
        {cart.length > 0 && !checkoutComplete && (
          <div className="p-5 border-t border-neutral-200 bg-neutral-50 space-y-3">
            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex items-center justify-between text-neutral-600">
                <span>SUBTOTAL</span>
                <span className="text-neutral-950 font-bold">{formatPKR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex items-center justify-between text-emerald-600 font-bold">
                  <span>DISCOUNT</span>
                  <span>-{formatPKR(discountAmount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-neutral-600">
                <span>ESTIMATED SHIPPING</span>
                <span>{isFreeShipping ? 'FREE' : 'PKR 250'}</span>
              </div>
              <p className="text-[10px] text-neutral-400 font-sans">
                Taxes and final delivery details calculated at checkout.
              </p>
            </div>

            <button
              onClick={handleMockCheckout}
              disabled={isCheckingOut}
              className="w-full py-4 bg-neutral-950 hover:bg-neutral-800 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {isCheckingOut ? (
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>CHECKOUT NOW • {formatPKR(subtotal + (isFreeShipping ? 0 : 250))}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
