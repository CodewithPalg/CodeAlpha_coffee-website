/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CreditCard, ShoppingBag, ShieldCheck, ArrowLeft, Send } from 'lucide-react';
import { Cart, User, Order } from '../types';

interface CheckoutViewProps {
  cart: Cart;
  currentUser: User | null;
  onPlaceOrder: (orderDetails: any) => Promise<Order | null>;
  setPage: (page: string, extra?: any) => void;
}

export default function CheckoutView({
  cart,
  currentUser,
  onPlaceOrder,
  setPage
}: CheckoutViewProps) {
  // Shipping info states (prefilled with logged in user if available)
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    street: currentUser?.address?.street || '',
    city: currentUser?.address?.city || '',
    state: currentUser?.address?.state || '',
    postalCode: currentUser?.address?.postalCode || '',
    country: currentUser?.address?.country || 'USA'
  });

  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'Credit Card' | 'PayPal'>('Cash on Delivery');
  
  // Simulated Card Info States
  const [cardInfo, setCardInfo] = useState({
    number: '',
    expiry: '',
    cvv: ''
  });

  const [placing, setPlacing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Sync profile data if logged-in user changes
  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: currentUser.name,
        email: currentUser.email,
        phone: currentUser.phone || '',
        street: currentUser.address?.street || '',
        city: currentUser.address?.city || '',
        state: currentUser.address?.state || '',
        postalCode: currentUser.address?.postalCode || '',
        country: currentUser.address?.country || 'USA'
      });
    }
  }, [currentUser]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCardInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardInfo({ ...cardInfo, [e.target.name]: e.target.value });
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.items.length === 0) {
      setErrorMsg('Your shopping cart is empty.');
      return;
    }
    setPlacing(true);
    setErrorMsg('');

    const orderPayload = {
      customerName: formData.name,
      email: formData.email,
      phone: formData.phone,
      shippingAddress: {
        street: formData.street,
        city: formData.city,
        state: formData.state,
        postalCode: formData.postalCode,
        country: formData.country
      },
      paymentMethod,
      items: cart.items.map(item => ({
        productId: item.productId,
        productName: item.product.name,
        productImage: item.product.image,
        price: item.product.discountPrice || item.product.price,
        quantity: item.quantity,
        weight: item.selectedWeight
      })),
      couponCode: cart.couponCode,
      discount: cart.discountAmount,
      shippingCharge: cart.shipping,
      tax: cart.tax,
      total: cart.grandTotal
    };

    try {
      const placedOrder = await onPlaceOrder(orderPayload);
      if (placedOrder) {
        setPage('order-confirm', { order: placedOrder });
      } else {
        setErrorMsg('We encountered an error processing your order. Please check item stock limits.');
      }
    } catch {
      setErrorMsg('Server connection issue placing order. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div id="checkout-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fade-in space-y-8">
      
      {/* Title */}
      <div className="border-b pb-4">
        <h1 className="font-serif text-3xl font-bold text-coffee-dark flex items-center gap-2">
          <ShieldCheck className="w-8 h-8 text-coffee-gold" /> Secure Checkout
        </h1>
        <p className="text-xs text-gray-400 mt-1">Provide your shipping details and select payment option to complete purchase.</p>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form Fields */}
        <div className="col-span-1 lg:col-span-8 space-y-6">
          
          {/* Section 1: Customer Info */}
          <div className="bg-white rounded-2xl border border-coffee-gold/10 p-6 shadow-sm space-y-4">
            <h3 className="font-serif text-base font-bold text-coffee-dark border-b pb-2 flex items-center gap-2">
              <span className="bg-coffee-gold text-coffee-dark w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs font-bold">1</span>
              Delivery Recipient Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-gray-500">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-coffee-cream/30 border border-gray-200 focus:border-coffee-gold rounded-xl p-3 text-xs focus:outline-none"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-gray-500">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-coffee-cream/30 border border-gray-200 focus:border-coffee-gold rounded-xl p-3 text-xs focus:outline-none"
                  required
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-[10px] font-bold uppercase text-gray-500">Email Address (Invoice delivery)</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-coffee-cream/30 border border-gray-200 focus:border-coffee-gold rounded-xl p-3 text-xs focus:outline-none"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2: Address */}
          <div className="bg-white rounded-2xl border border-coffee-gold/10 p-6 shadow-sm space-y-4">
            <h3 className="font-serif text-base font-bold text-coffee-dark border-b pb-2 flex items-center gap-2">
              <span className="bg-coffee-gold text-coffee-dark w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs font-bold">2</span>
              Shipping & Delivery Address
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
              <div className="space-y-1.5 sm:col-span-6">
                <label className="text-[10px] font-bold uppercase text-gray-500">Street Address</label>
                <input
                  type="text"
                  name="street"
                  placeholder="e.g. 100 Espresso Way, Apt 3B"
                  value={formData.street}
                  onChange={handleInputChange}
                  className="w-full bg-coffee-cream/30 border border-gray-200 focus:border-coffee-gold rounded-xl p-3 text-xs focus:outline-none"
                  required
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-[10px] font-bold uppercase text-gray-500">City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full bg-coffee-cream/30 border border-gray-200 focus:border-coffee-gold rounded-xl p-3 text-xs focus:outline-none"
                  required
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-[10px] font-bold uppercase text-gray-500">State / Region</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full bg-coffee-cream/30 border border-gray-200 focus:border-coffee-gold rounded-xl p-3 text-xs focus:outline-none"
                  required
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-[10px] font-bold uppercase text-gray-500">Postal Code (ZIP)</label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  className="w-full bg-coffee-cream/30 border border-gray-200 focus:border-coffee-gold rounded-xl p-3 text-xs focus:outline-none"
                  required
                />
              </div>
              <div className="space-y-1.5 sm:col-span-6">
                <label className="text-[10px] font-bold uppercase text-gray-500">Country</label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="w-full bg-coffee-cream/30 border border-gray-200 focus:border-coffee-gold rounded-xl p-3 text-xs focus:outline-none cursor-pointer"
                >
                  <option value="USA">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="UK">United Kingdom</option>
                  <option value="Australia">Australia</option>
                  <option value="Germany">Germany</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Payment */}
          <div className="bg-white rounded-2xl border border-coffee-gold/10 p-6 shadow-sm space-y-4">
            <h3 className="font-serif text-base font-bold text-coffee-dark border-b pb-2 flex items-center gap-2">
              <span className="bg-coffee-gold text-coffee-dark w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs font-bold">3</span>
              Select Payment Method
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'Cash on Delivery', title: 'Cash on Delivery', desc: 'Pay with cash upon arrival' },
                { id: 'Credit Card', title: 'Credit / Debit Card', desc: 'Secure direct checkout' },
                { id: 'PayPal', title: 'PayPal Payment', desc: 'Pay with external wallet' }
              ].map((p) => (
                <div
                  key={p.id}
                  onClick={() => setPaymentMethod(p.id as any)}
                  className={`border rounded-xl p-4 cursor-pointer transition-all ${
                    paymentMethod === p.id
                      ? 'border-coffee-gold bg-coffee-cream/40 ring-1 ring-coffee-gold shadow-sm font-semibold'
                      : 'border-gray-100 bg-white hover:border-gray-200'
                  }`}
                >
                  <p className="text-xs text-coffee-dark font-bold">{p.title}</p>
                  <p className="text-[10px] text-gray-400 mt-1">{p.desc}</p>
                </div>
              ))}
            </div>

            {/* Simulated Credit Card Fields */}
            {paymentMethod === 'Credit Card' && (
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 space-y-4 animate-fade-in">
                <div className="flex items-center justify-between text-xs font-semibold text-coffee-dark">
                  <span className="flex items-center gap-1.5"><CreditCard className="w-4 h-4 text-coffee-gold" /> Pay securely with card</span>
                  <div className="flex gap-1">
                    <span className="bg-stone-300 text-[8px] font-bold px-1.5 py-0.5 rounded text-stone-700">VISA</span>
                    <span className="bg-stone-300 text-[8px] font-bold px-1.5 py-0.5 rounded text-stone-700">MC</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="space-y-1 sm:col-span-4">
                    <label className="text-[9px] font-bold uppercase text-gray-400">Card Number</label>
                    <input
                      type="text"
                      name="number"
                      placeholder="4111 2222 3333 4444"
                      value={cardInfo.number}
                      onChange={handleCardInputChange}
                      className="w-full bg-white border border-gray-200 focus:border-coffee-gold rounded-lg p-2 text-xs focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[9px] font-bold uppercase text-gray-400">Expiration Date</label>
                    <input
                      type="text"
                      name="expiry"
                      placeholder="MM/YY"
                      value={cardInfo.expiry}
                      onChange={handleCardInputChange}
                      className="w-full bg-white border border-gray-200 focus:border-coffee-gold rounded-lg p-2 text-xs focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[9px] font-bold uppercase text-gray-400">CVV / Security Code</label>
                    <input
                      type="text"
                      name="cvv"
                      placeholder="123"
                      value={cardInfo.cvv}
                      onChange={handleCardInputChange}
                      className="w-full bg-white border border-gray-200 focus:border-coffee-gold rounded-lg p-2 text-xs focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => setPage('cart')}
            className="text-xs font-semibold text-coffee-gold hover:text-coffee-medium flex items-center gap-1 cursor-pointer py-2"
          >
            <ArrowLeft className="w-4 h-4" /> Go back to review shopping cart
          </button>
        </div>

        {/* Right Column: Summaries Breakdown */}
        <div className="col-span-1 lg:col-span-4 space-y-6">
          
          {/* Items checklist */}
          <div className="bg-white rounded-2xl border border-coffee-gold/10 p-5 shadow-sm space-y-4">
            <h3 className="font-serif text-sm font-bold text-coffee-dark uppercase tracking-wider flex items-center gap-1.5 border-b pb-2">
              <ShoppingBag className="w-4 h-4 text-coffee-gold" /> Order Contents ({cart.items.length})
            </h3>

            <div className="space-y-3.5 max-h-56 overflow-y-auto pr-2">
              {cart.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 border-b pb-2 last:border-b-0 last:pb-0">
                  <img src={item.product.image} alt={item.product.name} className="w-10 h-10 object-cover rounded-lg border" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-coffee-charcoal truncate">{item.product.name}</p>
                    <p className="text-[10px] text-gray-500 font-medium">{item.selectedWeight} × {item.quantity}</p>
                  </div>
                  <span className="text-xs font-bold font-mono text-coffee-dark shrink-0">
                    ${((item.product.discountPrice || item.product.price) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Secure Totals Summary */}
          <div className="bg-white rounded-2xl border border-coffee-gold/15 p-6 shadow-md space-y-4">
            <h3 className="font-serif text-base font-bold text-coffee-dark border-b pb-3">Final Invoice Summary</h3>
            
            <div className="space-y-2.5 text-xs text-gray-600 font-medium border-b pb-4">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-mono text-coffee-dark font-bold">${cart.subtotal.toFixed(2)}</span>
              </div>

              {cart.discountAmount > 0 && (
                <div className="flex justify-between text-rose-600 font-bold">
                  <span>Coupon Deduction</span>
                  <span className="font-mono">-${cart.discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping & Transit</span>
                {cart.shipping === 0 ? (
                  <span className="text-emerald-600 font-bold uppercase text-[10px]">Free Shipping</span>
                ) : (
                  <span className="font-mono text-coffee-dark font-bold">${cart.shipping.toFixed(2)}</span>
                )}
              </div>

              <div className="flex justify-between">
                <span>Sales Tax (8.5%)</span>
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

            {errorMsg && (
              <p className="text-xs font-bold text-rose-500 bg-rose-50 border border-rose-100 rounded-lg p-3 text-center">
                {errorMsg}
              </p>
            )}

            {/* Action submit */}
            <button
              type="submit"
              disabled={placing}
              className="w-full py-4 bg-coffee-dark hover:bg-coffee-gold hover:text-coffee-dark text-white font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 disabled:opacity-50"
            >
              {placing ? 'Authorizing & Placing...' : 'Confirm & Place Order'}
              <Send className="w-4 h-4" />
            </button>

            <div className="text-center pt-2">
              <span className="text-[10px] text-gray-400 font-semibold flex items-center justify-center gap-1">
                🛡️ Direct SSL encryption connection. Fully secured checkouts.
              </span>
            </div>
          </div>

        </div>

      </form>
    </div>
  );
}
