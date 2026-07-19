/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Star, ShieldCheck, Truck, RefreshCw, Plus, Minus, Heart, ShoppingBag, Send } from 'lucide-react';
import { Product, Review } from '../types';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
  onAddToCart: (product: Product, quantity: number, weight: string) => void;
  onToggleWishlist: (productId: string) => void;
  isWishlisted: boolean;
  onBuyNow: (product: Product, quantity: number, weight: string) => void;
  reviews: Review[];
  onAddReview: (productId: string, rating: number, comment: string, name: string) => Promise<boolean>;
  setPage: (page: string, extra?: any) => void;
}

export default function ProductDetailView({
  product,
  relatedProducts,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onBuyNow,
  reviews,
  onAddReview,
  setPage
}: ProductDetailViewProps) {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedWeight, setSelectedWeight] = useState(product.weight);
  const [quantity, setQuantity] = useState(1);
  
  // Review submission state
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newName, setNewName] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewMessage, setReviewMessage] = useState('');

  // Sync selected image if product changes
  useEffect(() => {
    setSelectedImage(product.image);
    setSelectedWeight(product.weight);
    setQuantity(1);
  }, [product]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setSubmittingReview(true);
    setReviewMessage('');

    try {
      const success = await onAddReview(product.id, newRating, newComment, newName);
      if (success) {
        setReviewMessage('Thank you! Your coffee review has been published.');
        setNewComment('');
        setNewName('');
        setNewRating(5);
      } else {
        setReviewMessage('Could not submit review. Please try again.');
      }
    } catch {
      setReviewMessage('Error submitting review.');
    } finally {
      setSubmittingReview(false);
      setTimeout(() => setReviewMessage(''), 5000);
    }
  };

  const incrementQty = () => {
    if (quantity < product.stockCount) {
      setQuantity(q => q + 1);
    }
  };

  const decrementQty = () => {
    if (quantity > 1) {
      setQuantity(q => q - 1);
    }
  };

  // Frequently bought together item calculation
  const accessoryOffer = relatedProducts.find(p => p.categoryId === 'cat-brewing' || p.categoryId === 'cat-mugs') || {
    id: 'prod-8',
    name: 'Artisanal Ribbed Ceramic Mug',
    price: 16.00,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=200'
  };

  const bundleTotal = (product.discountPrice || product.price) + accessoryOffer.price;

  return (
    <div id="product-detail-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fade-in space-y-16">
      
      {/* Breadcrumbs Navigation */}
      <nav id="breadcrumbs" className="flex items-center gap-2 text-xs font-semibold text-gray-500">
        <span onClick={() => setPage('home')} className="hover:text-coffee-gold cursor-pointer transition-colors">Home</span>
        <span>/</span>
        <span onClick={() => setPage('shop')} className="hover:text-coffee-gold cursor-pointer transition-colors">Shop</span>
        <span>/</span>
        <span className="text-coffee-dark truncate max-w-44 sm:max-w-xs">{product.name}</span>
      </nav>

      {/* Main Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Column: Image Gallery & Zoom */}
        <div className="col-span-1 md:col-span-6 space-y-4">
          <div className="aspect-square w-full rounded-2xl overflow-hidden bg-white border border-coffee-gold/10 relative shadow-md group">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Gallery Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {product.images?.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(img)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                  selectedImage === img ? 'border-coffee-gold shadow-md' : 'border-gray-200 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Detailed Product Info */}
        <div className="col-span-1 md:col-span-6 space-y-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-coffee-gold font-bold">
              Premium {product.roastLevel} Roast
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-coffee-dark mt-1">
              {product.name}
            </h1>
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1 text-amber-500 font-bold text-sm bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-100">
                <Star className="w-4 h-4 fill-current" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-xs font-medium text-amber-600/80">({reviews.length} Verified Reviews)</span>
              </div>
              <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-lg">
                ● {product.stockStatus}
              </span>
            </div>
          </div>

          {/* Price Tag */}
          <div className="p-4 bg-white border border-coffee-gold/10 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Single Unit Price</p>
              {product.discountPrice ? (
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-bold text-coffee-dark">${product.discountPrice.toFixed(2)}</span>
                  <span className="text-sm text-gray-400 line-through">${product.price.toFixed(2)}</span>
                </div>
              ) : (
                <span className="text-2xl font-bold text-coffee-dark mt-0.5 inline-block">${product.price.toFixed(2)}</span>
              )}
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Net Weight</p>
              <span className="text-sm font-semibold text-coffee-medium mt-0.5 inline-block">{selectedWeight}</span>
            </div>
          </div>

          {/* Technical Beans Metadata Grid */}
          <div className="grid grid-cols-2 gap-4 border-t border-b border-coffee-gold/15 py-4">
            <div className="text-xs">
              <span className="text-gray-400 font-semibold uppercase block">Origin Country</span>
              <span className="font-bold text-coffee-dark mt-0.5 inline-block">{product.origin}</span>
            </div>
            <div className="text-xs">
              <span className="text-gray-400 font-semibold uppercase block">Processing Method</span>
              <span className="font-bold text-coffee-dark mt-0.5 inline-block">{product.processingMethod}</span>
            </div>
            <div className="text-xs">
              <span className="text-gray-400 font-semibold uppercase block">Farm Elevation</span>
              <span className="font-bold text-coffee-dark mt-0.5 inline-block">{product.altitude}</span>
            </div>
            <div className="text-xs">
              <span className="text-gray-400 font-semibold uppercase block">Bag Size / Units</span>
              <span className="font-bold text-coffee-dark mt-0.5 inline-block">{product.weight}</span>
            </div>
          </div>

          {/* Flavor Notes pills */}
          {product.flavorNotes?.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Complex Flavor Profile</label>
              <div className="flex flex-wrap gap-2">
                {product.flavorNotes.map((note, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 bg-coffee-cream border border-coffee-gold/25 text-coffee-dark text-xs font-semibold rounded-full shadow-sm"
                  >
                    ✦ {note}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Brewing Recommendations */}
          {product.brewingRecommendations?.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Brewing Recommendations</label>
              <div className="flex flex-wrap gap-2">
                {product.brewingRecommendations.map((rec, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 bg-stone-900 text-stone-200 text-xs font-mono rounded-lg flex items-center gap-1.5"
                  >
                    <span>☕</span> {rec}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Weight Selection (If applicable) */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Select Bag Weight</label>
            <div className="flex gap-2">
              {['250g', '500g', '1kg'].map((wt) => (
                <button
                  key={wt}
                  onClick={() => setSelectedWeight(wt)}
                  className={`px-4 py-2 text-xs font-bold border rounded-xl transition-all cursor-pointer ${
                    selectedWeight === wt
                      ? 'bg-coffee-dark text-white border-coffee-dark shadow-md'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {wt}
                </button>
              ))}
            </div>
          </div>

          {/* Qty & Add/Buy CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-100">
            {/* Qty Selector */}
            <div className="flex items-center border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm">
              <button
                onClick={decrementQty}
                className="p-3 hover:bg-gray-50 text-gray-500 transition-colors cursor-pointer"
                aria-label="Decrease Quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center text-sm font-bold text-coffee-dark font-mono">
                {quantity}
              </span>
              <button
                onClick={incrementQty}
                className="p-3 hover:bg-gray-50 text-gray-500 transition-colors cursor-pointer"
                aria-label="Increase Quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* CTA Actions */}
            <div className="flex-1 flex gap-3 min-w-[240px]">
              <button
                onClick={() => onAddToCart(product, quantity, selectedWeight)}
                disabled={product.stockStatus === 'Out of Stock'}
                className="flex-1 bg-white hover:bg-coffee-cream border border-coffee-dark text-coffee-dark font-bold text-sm py-3.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-4 h-4" />
                Add To Cart
              </button>
              <button
                onClick={() => onBuyNow(product, quantity, selectedWeight)}
                disabled={product.stockStatus === 'Out of Stock'}
                className="flex-1 bg-coffee-gold hover:bg-coffee-accent text-coffee-dark font-bold text-sm py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Buy Now
              </button>
            </div>

            {/* Wishlist toggle */}
            <button
              onClick={() => onToggleWishlist(product.id)}
              className="p-3.5 border border-gray-200 rounded-xl hover:bg-rose-50 hover:text-rose-500 transition-colors cursor-pointer active:scale-95 text-gray-400"
              aria-label="Toggle Wishlist"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
          </div>

          {/* Reassurance Badges */}
          <div className="grid grid-cols-3 gap-2 bg-gray-50 rounded-xl p-3 text-center text-[10px] text-gray-500 font-semibold">
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck className="w-4.5 h-4.5 text-coffee-gold" />
              <span>100% Quality Certified</span>
            </div>
            <div className="flex flex-col items-center gap-1 border-l border-r border-gray-200">
              <Truck className="w-4.5 h-4.5 text-coffee-gold" />
              <span>Fresh Roast Shipping</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <RefreshCw className="w-4.5 h-4.5 text-coffee-gold" />
              <span>30-Day Pure Return</span>
            </div>
          </div>

        </div>
      </div>

      {/* Frequently Bought Together Bundle */}
      <section id="frequently-bought" className="bg-white border border-coffee-gold/10 rounded-2xl p-6 shadow-sm">
        <h3 className="font-serif text-lg font-bold text-coffee-dark mb-4">Frequently Bought Together</h3>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-3">
              <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-xl border" />
              <div>
                <p className="text-xs font-bold text-coffee-charcoal truncate max-w-48">{product.name}</p>
                <p className="text-[11px] text-coffee-gold font-mono">${(product.discountPrice || product.price).toFixed(2)}</p>
              </div>
            </div>
            <span className="text-lg font-bold text-gray-300 font-mono">+</span>
            <div className="flex items-center gap-3">
              <img src={accessoryOffer.image} alt={accessoryOffer.name} className="w-16 h-16 object-cover rounded-xl border" />
              <div>
                <p className="text-xs font-bold text-coffee-charcoal truncate max-w-48">{accessoryOffer.name}</p>
                <p className="text-[11px] text-coffee-gold font-mono">${accessoryOffer.price.toFixed(2)}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 shrink-0 bg-coffee-cream/40 px-5 py-3 rounded-xl border border-coffee-gold/10 w-full md:w-auto justify-between md:justify-start">
            <div className="text-xs font-medium">
              Bundle Total: <span className="font-bold text-coffee-dark text-base font-mono">${bundleTotal.toFixed(2)}</span>
            </div>
            <button
              onClick={() => {
                onAddToCart(product, 1, selectedWeight);
                // Also add secondary accessory to cart
                if (accessoryOffer.id) {
                  onAddToCart(accessoryOffer as Product, 1, 'Unit');
                }
              }}
              className="px-4 py-2 bg-coffee-dark hover:bg-coffee-gold hover:text-coffee-dark text-white rounded-lg text-xs font-bold cursor-pointer transition-colors shadow-sm"
            >
              Add Both to Cart
            </button>
          </div>
        </div>
      </section>

      {/* Product reviews & submission form */}
      <section id="reviews" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-t border-coffee-gold/10 pt-12">
        {/* Left: Summary and form */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-coffee-dark">Customer Reviews</h3>
          
          <div className="flex items-center gap-4 bg-coffee-cream/40 border border-coffee-gold/10 p-5 rounded-2xl">
            <div className="text-center">
              <p className="text-3xl font-bold text-coffee-dark font-mono">{product.rating.toFixed(1)}</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase mt-0.5">Out of 5.0</p>
            </div>
            <div className="flex-1">
              <div className="flex gap-1 text-coffee-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-current' : 'text-gray-200'}`} />
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-1.5 font-medium">{reviews.length} total customer evaluations.</p>
            </div>
          </div>

          {/* Form to submit review */}
          <form onSubmit={handleReviewSubmit} className="bg-white border border-coffee-gold/15 p-6 rounded-2xl shadow-sm space-y-4">
            <h4 className="font-serif text-sm font-bold text-coffee-dark uppercase tracking-wider">Share your experience</h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-gray-500">Your Name</label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-gray-50 border p-2.5 text-xs rounded-xl focus:outline-none"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-gray-500">Star Rating</label>
                <select
                  value={newRating}
                  onChange={(e) => setNewRating(Number(e.target.value))}
                  className="w-full bg-gray-50 border p-2.5 text-xs rounded-xl focus:outline-none cursor-pointer"
                >
                  <option value="5">5 Stars (Excellent)</option>
                  <option value="4">4 Stars (Good)</option>
                  <option value="3">3 Stars (Average)</option>
                  <option value="2">2 Stars (Disappointing)</option>
                  <option value="1">1 Star (Poor)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-gray-500">Review Comments</label>
              <textarea
                rows={3}
                placeholder="What did you think of the roast, acidity, and flavor notes? What brewing method did you use?"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full bg-gray-50 border p-3 text-xs rounded-xl focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={submittingReview}
              className="w-full py-3 bg-coffee-dark hover:bg-coffee-gold hover:text-coffee-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
            >
              {submittingReview ? 'Publishing...' : 'Submit Review'}
              <Send className="w-3.5 h-3.5" />
            </button>
            {reviewMessage && (
              <p className="text-xs text-center font-bold text-emerald-600 mt-2">{reviewMessage}</p>
            )}
          </form>
        </div>

        {/* Right: Reviews List */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-serif text-lg font-bold text-coffee-dark border-b pb-2">Verified Customer Stories</h3>
          {reviews.length > 0 ? (
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {reviews.map((rev) => (
                <div key={rev.id} className="bg-white border border-gray-50 p-4 rounded-2xl shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-coffee-dark">{rev.userName}</h4>
                      <p className="text-[10px] text-gray-400 font-mono mt-0.5">
                        {new Date(rev.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-0.5 text-coffee-gold">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-gray-600 italic">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 rounded-2xl p-8 text-center text-gray-400 text-xs">
              Be the first to leave a review for {product.name}!
            </div>
          )}
        </div>
      </section>

      {/* Related Products Grid */}
      <section id="related-products" className="border-t border-coffee-gold/15 pt-12">
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-coffee-dark mb-6">Related Offerings</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.slice(0, 4).map((p) => {
            const isOutOfStock = p.stockStatus === 'Out of Stock';
            return (
              <div
                key={p.id}
                className="group bg-white rounded-2xl overflow-hidden border border-coffee-gold/10 hover:border-coffee-gold/30 shadow-sm hover:shadow-md transition-all flex flex-col h-full cursor-pointer"
                onClick={() => setPage('product-detail', { slug: p.slug })}
              >
                <div className="relative aspect-square w-full bg-gray-50 overflow-hidden">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 font-mono uppercase">{p.origin}</span>
                    <h4 className="font-serif text-sm font-bold text-coffee-dark mt-0.5 truncate">{p.name}</h4>
                  </div>
                  <div className="flex items-center justify-between mt-3 border-t border-gray-50 pt-2 text-xs font-bold text-coffee-dark">
                    <span>${(p.discountPrice || p.price).toFixed(2)}</span>
                    <span className="text-coffee-gold text-[10px] font-mono">View Details</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
