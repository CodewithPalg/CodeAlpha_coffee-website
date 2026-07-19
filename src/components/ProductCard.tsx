/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, Heart, Eye, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart: (product: Product, quantity: number, weight: string) => void;
  onToggleWishlist: (productId: string) => void;
  isWishlisted: boolean;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onQuickView
}: ProductCardProps) {
  const {
    id,
    name,
    shortDescription,
    price,
    discountPrice,
    origin,
    roastLevel,
    weight,
    rating,
    stockStatus,
    image
  } = product;

  // Render roast badge color
  const roastBadgeColor = () => {
    switch (roastLevel) {
      case 'Light': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Medium': return 'bg-orange-100 text-orange-900 border-orange-200';
      case 'Medium-Dark': return 'bg-amber-900/10 text-amber-950 border-amber-900/20';
      case 'Dark': return 'bg-stone-800 text-stone-100 border-stone-900';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const isOutOfStock = stockStatus === 'Out of Stock';

  return (
    <div
      id={`product-card-${id}`}
      className="group relative bg-white rounded-2xl overflow-hidden border border-coffee-gold/10 hover:border-coffee-gold/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full animate-fade-in"
    >
      {/* Top badges & buttons */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {discountPrice && (
          <span className="bg-rose-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
            Save {Math.round(((price - discountPrice) / price) * 100)}%
          </span>
        )}
        {product.isFeatured && (
          <span className="bg-coffee-gold text-coffee-dark text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
            Reserve
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={() => onToggleWishlist(id)}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-gray-400 hover:text-rose-500 hover:scale-110 active:scale-95 transition-all shadow-md"
        aria-label="Add to Wishlist"
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
      </button>

      {/* Image Gallery Container */}
      <div onClick={() => onQuickView(product)} className="relative aspect-square w-full bg-coffee-cream/40 overflow-hidden cursor-pointer">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-coffee-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button className="p-3 bg-white/95 rounded-full text-coffee-dark hover:text-coffee-gold hover:scale-105 transition-transform shadow-lg flex items-center gap-2 text-xs font-semibold">
            <Eye className="w-4 h-4" /> Quick View
          </button>
        </div>
      </div>

      {/* Info Content */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Origin & Roast */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-mono tracking-wider text-gray-500 uppercase truncate">
            Origin: {origin}
          </span>
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${roastBadgeColor()}`}>
            {roastLevel}
          </span>
        </div>

        {/* Product Name */}
        <h3
          onClick={() => onQuickView(product)}
          className="font-serif text-base font-bold text-coffee-dark hover:text-coffee-gold cursor-pointer transition-colors line-clamp-1 mb-1.5"
        >
          {name}
        </h3>

        {/* Short Description */}
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 mb-4 flex-1">
          {shortDescription}
        </p>

        {/* Weight & Rating */}
        <div className="flex items-center justify-between border-t border-gray-50 pt-3 mb-4 text-xs font-medium text-gray-500">
          <span>Weight: {weight}</span>
          <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded text-amber-700">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="font-bold">{rating.toFixed(1)}</span>
            <span className="text-[10px] text-amber-600/80">({product.ratingCount || 10})</span>
          </div>
        </div>

        {/* Price & Stock Status */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col">
            {discountPrice ? (
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-bold text-coffee-dark">${discountPrice.toFixed(2)}</span>
                <span className="text-xs text-gray-400 line-through">${price.toFixed(2)}</span>
              </div>
            ) : (
              <span className="text-base font-bold text-coffee-dark">${price.toFixed(2)}</span>
            )}
            <span className={`text-[10px] font-semibold mt-0.5 ${
              stockStatus === 'In Stock' ? 'text-emerald-600' : stockStatus === 'Low Stock' ? 'text-orange-500' : 'text-rose-500'
            }`}>
              ● {stockStatus}
            </span>
          </div>

          {/* Action CTA */}
          <button
            onClick={() => !isOutOfStock && onAddToCart(product, 1, weight)}
            disabled={isOutOfStock}
            className={`px-4 py-2.5 rounded-full font-bold text-xs tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 ${
              isOutOfStock
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                : 'bg-coffee-dark hover:bg-coffee-medium text-white hover:shadow-lg hover:shadow-coffee-dark/15'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
