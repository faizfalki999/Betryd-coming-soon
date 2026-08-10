import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus, Sparkles } from 'lucide-react';
import type { Product } from '../../data/products';
import { formatPKR, calculateDiscount } from '../../utils/currency';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, isWishlisted, toggleWishlist } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [selectedQuickSize, setSelectedQuickSize] = useState<string>(product.sizes[0] || 'M');

  const discountPercent = calculateDiscount(product.price, product.salePrice);
  const currentPrice = product.salePrice || product.price;
  const wishlisted = isWishlisted(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, selectedQuickSize, product.colors[0]?.name || 'Standard', 1);
  };

  return (
    <div
      className="group relative flex flex-col bg-white select-none transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Frame */}
      <div className="relative aspect-3/4 w-full overflow-hidden bg-neutral-100 rounded-xl mb-3 border border-neutral-200/60 group-hover:border-neutral-400 transition-colors">
        <Link to={`/products/${product.slug}`} className="block w-full h-full">
          {/* Main Front Look Image */}
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-cover object-center transition-all duration-700 ${
              isHovered && product.images[1] ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
            }`}
          />

          {/* Secondary Hover Look / Back Graphic Image */}
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={`${product.name} alternate`}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ${
                isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            />
          )}
        </Link>

        {/* Top Badges (New, Sale, Sold Out) */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10 pointer-events-none">
          {!product.inStock && (
            <span className="px-2.5 py-1 bg-neutral-900 text-white font-mono text-[10px] font-bold tracking-widest uppercase rounded-md shadow-sm">
              SOLD OUT
            </span>
          )}
          {product.inStock && discountPercent && (
            <span className="px-2.5 py-1 bg-rose-600 text-white font-mono text-[10px] font-bold tracking-widest uppercase rounded-md shadow-sm">
              {discountPercent}% OFF
            </span>
          )}
          {product.inStock && product.isNewDrop && !discountPercent && (
            <span className="px-2.5 py-1 bg-neutral-950 text-white font-mono text-[10px] font-bold tracking-widest uppercase rounded-md shadow-sm flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-amber-400" />
              <span>NEW IN</span>
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-all shadow-sm z-10 cursor-pointer ${
            wishlisted
              ? 'bg-rose-500 text-white'
              : 'bg-white/80 text-neutral-800 hover:bg-white hover:text-black opacity-0 group-hover:opacity-100'
          }`}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Add Overlay on Desktop Hover */}
        {product.inStock && (
          <div
            className={`absolute bottom-3 left-3 right-3 z-20 transition-all duration-300 transform hidden sm:block ${
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
            }`}
          >
            <div className="bg-white/95 backdrop-blur-md p-2 rounded-xl border border-neutral-200/90 shadow-xl flex items-center justify-between gap-2">
              {/* Size Chips */}
              <div className="flex items-center gap-1 overflow-x-auto py-0.5">
                {product.sizes.map((size) => {
                  const isOutOfStock = product.outOfStockSizes?.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={isOutOfStock}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (!isOutOfStock) setSelectedQuickSize(size);
                      }}
                      className={`px-2 py-1 text-[10px] font-mono font-bold rounded transition-colors cursor-pointer ${
                        selectedQuickSize === size
                          ? 'bg-neutral-950 text-white'
                          : isOutOfStock
                          ? 'text-neutral-300 line-through cursor-not-allowed'
                          : 'text-neutral-700 hover:bg-neutral-100'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {/* Add CTA */}
              <button
                type="button"
                onClick={handleQuickAdd}
                className="px-3 py-1.5 bg-neutral-950 hover:bg-neutral-800 text-white text-[10px] font-mono font-bold tracking-wider uppercase rounded-lg shadow-sm flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span>ADD</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Product Meta (Title, Price, Color Swatches) */}
      <div className="flex flex-col gap-1 px-1">
        {/* Color Palette Indicators */}
        <div className="flex items-center gap-1.5 mb-1">
          {product.colors.map((c) => (
            <span
              key={c.name}
              title={c.name}
              className="w-2.5 h-2.5 rounded-full border border-neutral-300 shrink-0"
              style={{ backgroundColor: c.hex }}
            />
          ))}
          {product.fabricGsm && (
            <span className="text-[10px] font-mono text-neutral-400 ml-auto uppercase truncate">
              {product.fabricGsm}
            </span>
          )}
        </div>

        {/* Product Title */}
        <Link
          to={`/products/${product.slug}`}
          className="font-mono text-xs sm:text-sm font-bold tracking-tight text-neutral-900 group-hover:text-black line-clamp-1 uppercase"
        >
          {product.name}
        </Link>

        {/* Price in PKR */}
        <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-bold text-neutral-950">
          <span>{formatPKR(currentPrice)}</span>
          {product.salePrice && (
            <span className="text-neutral-400 line-through text-xs font-normal">
              {formatPKR(product.price)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
