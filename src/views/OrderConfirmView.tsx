/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CheckCircle, Calendar, Truck, ArrowRight, ShoppingBag } from 'lucide-react';
import { Order } from '../types';

interface OrderConfirmViewProps {
  order: Order;
  setPage: (page: string, extra?: any) => void;
}

export default function OrderConfirmView({ order, setPage }: OrderConfirmViewProps) {
  // Estimated roast date (next day)
  const roastDate = new Date(new Date(order.createdAt).getTime() + 24 * 60 * 60 * 1000).toLocaleDateString([], {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div id="order-confirm-view" className="max-w-3xl mx-auto px-4 py-8 sm:py-12 animate-fade-in space-y-8">
      
      {/* Upper Success card banner */}
      <div className="bg-white rounded-3xl border border-coffee-gold/15 p-8 text-center shadow-xl space-y-4">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-inner border border-emerald-100 animate-pulse">
          <CheckCircle className="w-10 h-10" />
        </div>
        <div className="space-y-1.5">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-coffee-dark">Order Confirmed!</h1>
          <p className="text-xs text-gray-500">Thank you, <span className="font-bold text-coffee-medium">{order.customerName}</span>! Your order has been registered under invoice <span className="font-mono font-bold text-coffee-gold">{order.id}</span>.</p>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed max-w-md mx-auto">
          An receipt invoice copy has been dispatched to <span className="font-bold font-mono text-coffee-dark">{order.email}</span>. Our master roasters are preparing your select microlots for small-batch fresh roasting!
        </p>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 justify-center pt-2">
          <button
            onClick={() => setPage('shop')}
            className="px-6 py-3 bg-coffee-cream hover:bg-coffee-gold hover:text-coffee-dark border border-coffee-gold/25 text-coffee-dark font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-sm"
          >
            Continue Catalog Shopping
          </button>
          <button
            onClick={() => setPage('dashboard')}
            className="px-6 py-3 bg-coffee-dark hover:bg-coffee-medium text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md flex items-center gap-1.5"
          >
            Track Order In Dashboard <ArrowRight className="w-3.5 h-3.5 text-coffee-gold" />
          </button>
        </div>
      </div>

      {/* Roastery and Shipping Schedule Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Roast card */}
        <div className="bg-white rounded-2xl border border-coffee-gold/10 p-5 shadow-sm flex gap-3.5 items-start">
          <div className="p-2.5 bg-coffee-cream rounded-xl text-coffee-gold shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-xs">
            <h4 className="font-bold text-coffee-dark">Scheduled Roast Batch</h4>
            <p className="font-semibold text-coffee-medium">{roastDate}</p>
            <p className="text-[10px] text-gray-400">Beans are roasted on-demand to preserve peak aromatic oils.</p>
          </div>
        </div>

        {/* Courier dispatch card */}
        <div className="bg-white rounded-2xl border border-coffee-gold/10 p-5 shadow-sm flex gap-3.5 items-start">
          <div className="p-2.5 bg-coffee-cream rounded-xl text-coffee-gold shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-xs">
            <h4 className="font-bold text-coffee-dark">Estimated Courier Dispatch</h4>
            <p className="font-semibold text-coffee-medium">Shipped via Express Delivery</p>
            <p className="text-[10px] text-gray-400">Arrives roughly 2 days after roasting with full GPS tracking.</p>
          </div>
        </div>

      </div>

      {/* Invoice Details card */}
      <div className="bg-white rounded-3xl border border-coffee-gold/15 p-6 sm:p-8 shadow-sm space-y-6">
        <h3 className="font-serif text-lg font-bold text-coffee-dark border-b pb-2">Itemized Roast Invoice</h3>
        
        {/* Items */}
        <div className="space-y-4 border-b pb-4">
          {order.items.map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <img src={item.productImage} alt={item.productName} className="w-12 h-12 object-cover rounded-xl border shrink-0 bg-gray-50" />
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-coffee-charcoal truncate">{item.productName}</h4>
                <p className="text-[10px] text-gray-400 font-medium">{item.weight} • Qty: {item.quantity}</p>
              </div>
              <span className="text-xs font-bold font-mono text-coffee-dark">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        {/* Address and Calculation rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          
          {/* Shipping destination */}
          <div className="text-xs space-y-1.5 text-gray-600">
            <p className="font-bold uppercase text-gray-400 tracking-wider text-[10px]">Delivery Address Destination</p>
            <p className="font-bold text-coffee-dark">{order.customerName}</p>
            <p className="leading-relaxed">
              {order.shippingAddress.street} <br />
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode} <br />
              {order.shippingAddress.country}
            </p>
            <p className="pt-2">Phone: <span className="font-mono font-bold text-coffee-dark">{order.phone}</span></p>
            <p>Payment Mode: <span className="font-bold text-coffee-gold">{order.paymentMethod}</span></p>
          </div>

          {/* Pricing totals */}
          <div className="space-y-2.5 text-xs text-gray-600 font-medium">
            <div className="flex justify-between">
              <span>Items Total</span>
              <span className="font-mono text-coffee-dark font-bold">
                ${(order.total - order.tax - order.shippingCharge + order.discount).toFixed(2)}
              </span>
            </div>

            {order.discount > 0 && (
              <div className="flex justify-between text-rose-600 font-bold">
                <span>Applied Discount</span>
                <span className="font-mono">-${order.discount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Roastery Courier Shipping</span>
              {order.shippingCharge === 0 ? (
                <span className="text-emerald-600 font-bold uppercase text-[9px]">Free shipping</span>
              ) : (
                <span className="font-mono text-coffee-dark font-bold">${order.shippingCharge.toFixed(2)}</span>
              )}
            </div>

            <div className="flex justify-between border-b pb-2.5">
              <span>Sales Taxes (8.5%)</span>
              <span className="font-mono text-coffee-dark font-bold">${order.tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between items-baseline pt-1.5 font-bold text-coffee-dark">
              <span className="text-sm font-serif">Invoice Grand Total</span>
              <span className="text-lg font-mono text-coffee-gold">${order.total.toFixed(2)}</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
