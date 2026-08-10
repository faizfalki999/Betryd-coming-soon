import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronRight,
  Sparkles,
  Heart,
  Ruler,
  Truck,
  Plus,
  Minus,
  ChevronDown
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatPKR, calculateDiscount } from '../utils/currency';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/product/ProductCard';
import { SizeGuideModal } from '../components/product/SizeGuideModal';

export const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart, isWishlisted, toggleWishlist } = useCart();

  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // Accordion state
  const [openAccordion, setOpenAccordion] = useState<'details' | 'fit' | 'shipping'>('details');

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImageIndex(0);
    setSelectedSize(product.sizes[0] || 'M');
    setSelectedColor(product.colors[0]?.name || 'Standard');
    setQuantity(1);
  }, [slug]);

  const discountPercent = calculateDiscount(product.price, product.salePrice);
  const currentPrice = product.salePrice || product.price;
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection)
  ).slice(0, 4);

  return (
    <div className="w-full bg-white text-neutral-900 select-none pb-24">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 border-b border-neutral-100 text-xs font-mono text-neutral-500 flex items-center gap-2">
        <Link to="/" className="hover:text-black">HOME</Link>
        <span>/</span>
        <Link to={`/collections/${product.category}`} className="hover:text-black uppercase">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-neutral-950 font-bold uppercase truncate">{product.name}</span>
      </div>

      {/* Main Product Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          
          {/* Left Column: Image Gallery (Thumbnail Strip + Main Viewport) */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            
            {/* Thumbnail Strip */}
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto shrink-0 no-scrollbar">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-20 sm:w-20 sm:h-26 rounded-xl overflow-hidden bg-neutral-100 border-2 transition-all shrink-0 cursor-pointer ${
                    activeImageIndex === idx
                      ? 'border-neutral-950 shadow-md'
                      : 'border-neutral-200/80 hover:border-neutral-400 opacity-75'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Image Stage */}
            <div className="relative flex-1 aspect-3/4 bg-neutral-100 rounded-2xl overflow-hidden border border-neutral-200 shadow-sm">
              <img
                src={product.images[activeImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-all duration-500"
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
                {discountPercent && (
                  <span className="px-3 py-1 bg-rose-600 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-lg shadow-sm">
                    {discountPercent}% OFF
                  </span>
                )}
                {product.isNewDrop && (
                  <span className="px-3 py-1 bg-neutral-950 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-lg shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    <span>DROP 01</span>
                  </span>
                )}
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition-all shadow-md cursor-pointer ${
                  wishlisted
                    ? 'bg-rose-500 text-white'
                    : 'bg-white/90 text-neutral-800 hover:bg-white hover:text-black'
                }`}
                aria-label="Wishlist toggle"
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

          </div>

          {/* Right Column: Product Purchasing Details & Accordions */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Title & Collection Tag */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 uppercase tracking-widest mb-1.5">
                <span>{product.collection}</span>
                <span>•</span>
                <span className="text-emerald-600 font-bold">IN STOCK</span>
              </div>
              <h1 className="font-sans text-2xl sm:text-3xl font-black uppercase text-neutral-950 tracking-tight leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Price in PKR */}
            <div className="flex items-baseline gap-3 font-mono">
              <span className="text-2xl sm:text-3xl font-bold text-neutral-950">
                {formatPKR(currentPrice)}
              </span>
              {product.salePrice && (
                <span className="text-base text-neutral-400 line-through">
                  {formatPKR(product.price)}
                </span>
              )}
              <span className="text-xs text-neutral-500 font-normal">
                (All taxes included)
              </span>
            </div>

            {/* Color Variant Selector */}
            <div className="space-y-2 pt-2 border-t border-neutral-100">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold uppercase text-neutral-800">
                  COLOR: <strong className="text-black">{selectedColor}</strong>
                </span>
              </div>

              <div className="flex items-center gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`group relative p-1 rounded-full border-2 transition-all cursor-pointer ${
                      selectedColor === c.name ? 'border-neutral-950 scale-110' : 'border-transparent hover:border-neutral-300'
                    }`}
                  >
                    <span
                      className="block w-6 h-6 rounded-full border border-neutral-300 shadow-xs"
                      style={{ backgroundColor: c.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2 pt-2 border-t border-neutral-100">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold uppercase text-neutral-800">
                  SELECT SIZE: <strong className="text-black">{selectedSize}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="text-neutral-500 hover:text-black flex items-center gap-1 underline underline-offset-2 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>SIZE GUIDE</span>
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size) => {
                  const isOut = product.outOfStockSizes?.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={isOut}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-xs font-mono font-bold rounded-xl border transition-all cursor-pointer ${
                        selectedSize === size
                          ? 'bg-neutral-950 text-white border-neutral-950 shadow-sm'
                          : isOut
                          ? 'text-neutral-300 border-neutral-100 line-through cursor-not-allowed bg-neutral-50'
                          : 'text-neutral-800 border-neutral-200 hover:border-neutral-400 bg-white'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper & Add to Bag */}
            <div className="flex items-center gap-3 pt-4">
              <div className="flex items-center border border-neutral-300 rounded-xl bg-neutral-50 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2 text-neutral-600 hover:text-black cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-3 font-mono text-sm font-bold text-neutral-950 min-w-8 text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-2 text-neutral-600 hover:text-black cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 py-4 bg-neutral-950 hover:bg-neutral-800 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>ADD TO BAG • {formatPKR(currentPrice * quantity)}</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Delivery Highlight Pill */}
            <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200/80 space-y-2 text-xs font-mono text-neutral-700">
              <div className="flex items-center gap-2 text-neutral-950 font-bold">
                <Truck className="w-4 h-4 text-emerald-600" />
                <span>EXPRESS DELIVERY ACROSS PAKISTAN (2-4 DAYS)</span>
              </div>
              <p className="text-[11px] text-neutral-500 font-sans">
                Cash on Delivery (COD) available nationwide. Free shipping over PKR 10,000.
              </p>
            </div>

            {/* Streetwear Tech Accordion Tabs */}
            <div className="divide-y divide-neutral-200 border-y border-neutral-200 pt-1">
              
              {/* Accordion 1: Description & Specifications */}
              <div>
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'details' ? '' as any : 'details')}
                  className="w-full py-4 flex items-center justify-between font-mono text-xs font-bold uppercase text-neutral-950 cursor-pointer"
                >
                  <span>FABRIC & CRAFTSMANSHIP</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'details' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'details' && (
                  <div className="pb-4 text-xs text-neutral-600 space-y-3 font-sans leading-relaxed animate-fadeIn">
                    <p>{product.description}</p>
                    <ul className="space-y-1.5 pl-4 list-disc text-neutral-700 font-mono text-[11px]">
                      {product.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Accordion 2: Size & Fit */}
              <div>
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'fit' ? '' as any : 'fit')}
                  className="w-full py-4 flex items-center justify-between font-mono text-xs font-bold uppercase text-neutral-950 cursor-pointer"
                >
                  <span>SILHOUETTE & SIZING</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'fit' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'fit' && (
                  <div className="pb-4 text-xs text-neutral-600 space-y-2 font-sans animate-fadeIn">
                    <p><strong>Fit Type:</strong> {product.fit}</p>
                    <p><strong>Model Sizing:</strong> {product.modelInfo}</p>
                    <p>For a tailored classic fit, we recommend ordering one size smaller than your standard size.</p>
                  </div>
                )}
              </div>

              {/* Accordion 3: Shipping & Returns */}
              <div>
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'shipping' ? '' as any : 'shipping')}
                  className="w-full py-4 flex items-center justify-between font-mono text-xs font-bold uppercase text-neutral-950 cursor-pointer"
                >
                  <span>SHIPPING & EASY EXCHANGES</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openAccordion === 'shipping' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'shipping' && (
                  <div className="pb-4 text-xs text-neutral-600 space-y-2 font-sans animate-fadeIn">
                    <p>We provide 7-day doorstep size exchanges. If your size isn't 100% ideal, contact our concierge at <strong>care@betryd.com</strong> or WhatsApp for an instant replacement.</p>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* You May Also Like Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 pt-12 border-t border-neutral-200">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-sans text-2xl sm:text-3xl font-black uppercase text-neutral-950 tracking-tight">
                COMPLETE THE FIT
              </h3>
              <Link to="/collections/all" className="font-mono text-xs font-bold text-neutral-500 hover:text-black uppercase">
                VIEW ALL DROPS →
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Sticky Mobile Add to Bag Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full z-40 bg-white/95 backdrop-blur-md border-t border-neutral-200 p-4 flex items-center justify-between gap-3 shadow-2xl">
        <div className="flex flex-col font-mono text-xs">
          <span className="font-bold text-neutral-950 truncate max-w-40">{product.name}</span>
          <span className="text-neutral-500 font-bold">{formatPKR(currentPrice)}</span>
        </div>

        <button
          onClick={handleAddToCart}
          className="flex-1 py-3 px-4 bg-neutral-950 text-white font-mono text-xs font-bold tracking-wider uppercase rounded-xl shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span>ADD TO BAG ({selectedSize})</span>
        </button>
      </div>

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />
    </div>
  );
};
