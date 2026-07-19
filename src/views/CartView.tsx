/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingCart, Trash2, Plus, Minus, ArrowLeft, ArrowRight, Tag, HelpCircle } from 'lucide-react';
import { Cart, CartItem } from '../types';

interface CartViewProps {
  cart: Cart;
  onUpdateQty: (productId: string, quantity: number, weight: string) => void;
  onRemoveItem: (productId: string, weight: string) => void;
  onApplyCoupon: (code: string) => Promise<{ success: boolean; message: string }>;
  onClearCoupon: () => void;
  setPage: (page: string, extra?: any) => void;
}

export default function CartView({
  cart,
  onUpdateQty,
  onRemoveItem,
  onApplyCoupon,
  onClearCoupon,
  setPage
}: CartViewProps) {
  const [couponInput, setCouponInput] = useState('');
  const [couponStatus, setCouponStatus] = useState<{ type: 'success' | 'error' | ''; text: string }>({ type: '', text: '' });
  const [applying, setApplying] = useState(false);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setApplying(true);
    setCouponStatus({ type: '', text: '' });

    try {
      const res = await onApplyCoupon(couponInput.trim());
      if (res.success) {
        setCouponStatus({ type: 'success', text: res.message });
      } else {
        setCouponStatus({ type: 'error', text: res.message });
      }
    } catch {
      setCouponStatus({ type: 'error', text: 'Error applying coupon' });
    } finally {
      setApplying(false);
    }
  };

  const handleRemoveCoupon = () => {
    onClearCoupon();
    setCouponInput('');
    setCouponStatus({ type: 'success', text: 'Coupon code removed.' });
    setTimeout(() => setCouponStatus({ type: '', text: '' }), 4000);
  };

  const isEmpty = cart.items.length === 0;

  return (
    <div id="cart-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fade-in space-y-8">
      
      {/* Title */}
      <div className="border-b pb-4">
        <h1 className="font-serif text-3xl font-bold text-coffee-dark flex items-center gap-2">
          <ShoppingCart className="w-8 h-8 text-coffee-gold" /> Your Shopping Cart
        </h1>
        <p className="text-xs text-gray-400 mt-1">Review your selections before proceeding to secure checkout.</p>
      </div>

      {isEmpty ? (
        /* Empty Cart State */
        <div className="bg-white border border-coffee-gold/15 rounded-3xl p-16 text-center max-w-md mx-auto space-y-6 shadow-sm">
          <div className="w-20 h-20 bg-coffee-cream rounded-full flex items-center justify-center text-coffee-gold mx-auto shadow-inner">
            <ShoppingCart className="w-9 h-9" />
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-xl font-bold text-coffee-dark">Your Cart is Empty</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Looks like you haven't selected any artisanal beans or coffee tools yet. Explore our freshly certified lots to get started!
            </p>
          </div>
          <button
            onClick={() => setPage('shop')}
            className="w-full py-3.5 bg-coffee-dark hover:bg-coffee-medium text-white font-bold text-sm rounded-xl transition-colors cursor-pointer uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4 text-coffee-gold" /> Start Exploring Coffee
          </button>
        </div>
      ) : (
        /* Active Cart Layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Cart Items rows */}
          <div className="col-span-1 lg:col-span-8 space-y-4">
            {cart.items.map((item) => {
              const itemPrice = item.product.discountPrice || item.product.price;
              const subtotalPrice = itemPrice * item.quantity;
              
              return (
                <div
                  key={`${item.productId}-${item.selectedWeight}`}
                  className="bg-white rounded-2xl border border-coffee-gold/10 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-center gap-4 sm:gap-6 hover:border-coffee-gold/20 transition-all"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl border shrink-0 bg-gray-50"
                    referrerPolicy="no-referrer"
                  />

                  {/* Details */}
                  <div className="flex-1 min-w-0 text-center sm:text-left space-y-1">
                    <h3
                      onClick={() => setPage('product-detail', { slug: item.product.slug })}
                      className="font-serif text-base font-bold text-coffee-dark hover:text-coffee-gold cursor-pointer transition-colors truncate"
                    >
                      {item.product.name}
                    </h3>
                    <p className="text-xs text-gray-500 font-medium">Origin: {item.product.origin} • Roast: {item.product.roastLevel}</p>
                    <p className="text-xs text-coffee-medium font-bold bg-coffee-cream/60 py-0.5 px-2 rounded-md inline-block">
                      Selected Size: {item.selectedWeight}
                    </p>
                  </div>

                  {/* Quantity and Actions controls */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 w-full sm:w-auto justify-between sm:justify-end">
                    
                    {/* Qty incrementer */}
                    <div className="flex items-center border border-gray-200 bg-white rounded-xl overflow-hidden shadow-sm">
                      <button
                        onClick={() => onUpdateQty(item.productId, item.quantity - 1, item.selectedWeight)}
                        className="p-2 hover:bg-gray-50 text-gray-500 cursor-pointer"
                        aria-label="Decrease Quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center text-xs font-bold font-mono text-coffee-dark">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.productId, item.quantity + 1, item.selectedWeight)}
                        className="p-2 hover:bg-gray-50 text-gray-500 cursor-pointer"
                        aria-label="Increase Quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Cost row */}
                    <div className="text-right shrink-0">
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Line Subtotal</p>
                      <span className="text-sm font-bold text-coffee-dark font-mono block mt-0.5">
                        ${subtotalPrice.toFixed(2)}
                      </span>
                    </div>

                    {/* Trash Delete */}
                    <button
                      onClick={() => onRemoveItem(item.productId, item.selectedWeight)}
                      className="p-2.5 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                      aria-label="Delete item"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Back action */}
            <button
              onClick={() => setPage('shop')}
              className="text-xs font-semibold text-coffee-gold hover:text-coffee-medium flex items-center gap-1 cursor-pointer py-2"
            >
              <ArrowLeft className="w-4 h-4" /> Continue browsing products
            </button>
          </div>

          {/* Right Column: Order Pricing Summary and Coupons */}
          <div className="col-span-1 lg:col-span-4 space-y-6">
            
            {/* Promo coupons form */}
            <div className="bg-white rounded-2xl border border-coffee-gold/10 p-5 shadow-sm space-y-4">
              <h3 className="font-serif text-sm font-bold text-coffee-dark uppercase tracking-wider flex items-center gap-1.5 border-b pb-2">
                <Tag className="w-4 h-4 text-coffee-gold" /> Promo Codes / Coupons
              </h3>

              {cart.couponCode ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold">Active Coupon: {cart.couponCode}</p>
                    <p className="text-[10px] text-emerald-600/95 mt-0.5">Applied discount successfully!</p>
                  </div>
                  <button
                    onClick={handleRemoveCoupon}
                    className="text-xs font-bold text-rose-500 hover:text-rose-700 underline shrink-0 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. BREW20"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    className="flex-1 bg-coffee-cream/40 border border-gray-200 focus:border-coffee-gold rounded-xl px-3 py-2 text-xs focus:outline-none uppercase"
                  />
                  <button
                    type="submit"
                    disabled={applying || !couponInput}
                    className="px-4 py-2 bg-coffee-dark hover:bg-coffee-gold hover:text-coffee-dark text-white rounded-xl text-xs font-bold cursor-pointer transition-colors disabled:opacity-50"
                  >
                    {applying ? 'Applying...' : 'Apply'}
                  </button>
                </form>
              )}

              {/* Dynamic status feedback */}
              {couponStatus.text && (
                <p className={`text-xs font-semibold ${couponStatus.type === 'success' ? 'text-emerald-600' : 'text-rose-500'}`}>
                  {couponStatus.text}
                </p>
              )}

              <p className="text-[10px] text-gray-400">
                Tip: Try <span className="font-bold text-coffee-gold font-mono">BREW20</span> (20% off over $30) or <span className="font-bold text-coffee-gold font-mono">COFFEEGOLD</span> ($10.00 off over $40).
              </p>
            </div>

            {/* Total Pricing Breakdown Card */}
            <div className="bg-white rounded-2xl border border-coffee-gold/15 p-6 shadow-md space-y-4">
              <h3 className="font-serif text-base font-bold text-coffee-dark border-b pb-3">Secure Order Summary</h3>
              
              <div className="space-y-2.5 text-xs text-gray-600 font-medium border-b pb-4">
                <div className="flex justify-between">
                  <span>Cart Items Subtotal</span>
                  <span className="font-mono text-coffee-dark font-bold">${cart.subtotal.toFixed(2)}</span>
                </div>

                {cart.discountAmount > 0 && (
                  <div className="flex justify-between text-rose-600">
                    <span>Active Coupon Discount</span>
                    <span className="font-mono font-bold">-${cart.discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  {cart.shipping === 0 ? (
                    <span className="text-emerald-600 font-bold uppercase">Free Shipping</span>
                  ) : (
                    <span className="font-mono text-coffee-dark font-bold">${cart.shipping.toFixed(2)}</span>
                  )}
                </div>

                <div className="flex justify-between">
                  <span>Estimated Sales Tax (8.5%)</span>
                  <span className="font-mono text-coffee-dark font-bold">${cart.tax.toFixed(2)}</span>
                </div>
              </div>

              {/* Total Row */}
              <div className="flex justify-between items-baseline pt-2">
                <span className="font-serif text-base font-bold text-coffee-dark">Grand Total</span>
                <span className="font-serif text-2xl font-bold text-coffee-gold font-mono">
                  ${cart.grandTotal.toFixed(2)}
                </span>
              </div>

              {/* Free shipping progress bar */}
              {cart.subtotal < 40 && (
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 text-[10px] text-amber-800">
                  <p className="font-bold">Add <span className="font-mono">${(40 - cart.subtotal).toFixed(2)}</span> more to qualify for <span className="uppercase">Free Shipping</span>!</p>
                  <div className="w-full bg-amber-200/40 h-1.5 rounded-full mt-1.5 overflow-hidden">
                    <div className="bg-coffee-gold h-full rounded-full transition-all" style={{ width: `${(cart.subtotal / 40) * 100}%` }} />
                  </div>
                </div>
              )}

              {/* Checkout actions buttons */}
              <button
                onClick={() => setPage('checkout')}
                className="w-full py-4 bg-coffee-dark hover:bg-coffee-medium text-white font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-95"
              >
                Proceed To Secure Checkout
                <ArrowRight className="w-4 h-4 text-coffee-gold" />
              </button>

              <div className="text-center pt-2">
                <span className="text-[10px] text-gray-400 font-semibold flex items-center justify-center gap-1">
                  🔒 Secured 256-bit encrypted data transit.
                </span>
              </div>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}
