import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import type { CartItem } from '../../context/CartContext';
import { formatPKR } from '../../utils/currency';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  onCloseDrawer: () => void;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({
  item,
  onUpdateQty,
  onRemove,
  onCloseDrawer
}) => {
  return (
    <div className="flex gap-4 py-4 border-b border-neutral-100 last:border-0 select-none">
      {/* Product Thumbnail */}
      <Link
        to={`/products/${item.product.slug}`}
        onClick={onCloseDrawer}
        className="w-20 h-26 shrink-0 bg-neutral-100 rounded-lg overflow-hidden border border-neutral-200"
      >
        <img
          src={item.product.images[0]}
          alt={item.product.name}
          className="w-full h-full object-cover object-center hover:scale-105 transition-transform"
        />
      </Link>

      {/* Item Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              to={`/products/${item.product.slug}`}
              onClick={onCloseDrawer}
              className="font-mono text-xs font-bold text-neutral-950 uppercase hover:text-black line-clamp-2"
            >
              {item.product.name}
            </Link>

            <button
              onClick={() => onRemove(item.id)}
              className="text-neutral-400 hover:text-rose-600 p-1 transition-colors cursor-pointer"
              aria-label="Remove item"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2 mt-1 font-mono text-[11px] text-neutral-500">
            <span>SIZE: <strong className="text-neutral-900">{item.selectedSize}</strong></span>
            <span>•</span>
            <span className="truncate">{item.selectedColor}</span>
          </div>
        </div>

        {/* Quantity Stepper & Price */}
        <div className="flex items-center justify-between mt-3">
          {/* Stepper */}
          <div className="flex items-center border border-neutral-300 rounded-lg bg-neutral-50">
            <button
              onClick={() => onUpdateQty(item.id, item.quantity - 1)}
              className="p-1.5 text-neutral-600 hover:text-neutral-950 cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="px-2 font-mono text-xs font-bold text-neutral-950 min-w-6 text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQty(item.id, item.quantity + 1)}
              className="p-1.5 text-neutral-600 hover:text-neutral-950 cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Line Price in PKR */}
          <span className="font-mono text-xs font-bold text-neutral-950">
            {formatPKR(item.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
};
