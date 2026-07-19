/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shield, Coffee, TrendingUp, DollarSign, Package, ShoppingBag, Mail, MessageSquare, Plus, Check } from 'lucide-react';
import { Order, Product, Category } from '../types';

interface AdminPanelProps {
  products: Product[];
  categories: Category[];
  orders: Order[];
  contactInquiries: any[];
  newsletterEmails: string[];
  onAddProduct: (newProduct: any) => Promise<boolean>;
  onUpdateProductStockPrice: (productId: string, stock: number, price: number) => Promise<boolean>;
  onUpdateOrderStatus: (orderId: string, status: string) => Promise<boolean>;
  onClearContactInquiry: (id: string) => Promise<boolean>;
  setPage: (page: string) => void;
}

export default function AdminPanel({
  products,
  categories,
  orders,
  contactInquiries,
  newsletterEmails,
  onAddProduct,
  onUpdateProductStockPrice,
  onUpdateOrderStatus,
  onClearContactInquiry,
  setPage
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'contacts' | 'newsletters'>('orders');
  
  // New Product form state
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState(18.00);
  const [newProdStock, setNewProdStock] = useState(50);
  const [newProdOrigin, setNewProdOrigin] = useState('Ethiopia');
  const [newProdRoast, setNewProdRoast] = useState('Medium');
  const [newProdCategory, setNewProdCategory] = useState('cat-beans');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600');
  const [newProdDesc, setNewProdDesc] = useState('Fresh specialty hand-selected single-origin microlot.');
  const [addingProduct, setAddingProduct] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Inline stock edit state
  const [editingProdId, setEditingProdId] = useState<string | null>(null);
  const [editStockValue, setEditStockValue] = useState(0);
  const [editPriceValue, setEditPriceValue] = useState(0);

  // Financial Sourcing Analytics Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'Pending').length;
  const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;
    setAddingProduct(true);
    setSuccessMsg('');

    const newPayload = {
      name: newProdName,
      price: newProdPrice,
      stockCount: newProdStock,
      origin: newProdOrigin,
      roastLevel: newProdRoast,
      categoryId: newProdCategory,
      image: newProdImage,
      description: newProdDesc
    };

    try {
      const ok = await onAddProduct(newPayload);
      if (ok) {
        setSuccessMsg(`Coffee "${newProdName}" successfully cataloged!`);
        setNewProdName('');
        setNewProdPrice(18.00);
        setNewProdStock(50);
        setNewProdDesc('Fresh specialty hand-selected single-origin microlot.');
      } else {
        setSuccessMsg('Could not register product. Try a unique slug.');
      }
    } catch {
      setSuccessMsg('Error calling admin product service.');
    } finally {
      setAddingProduct(false);
      setTimeout(() => setSuccessMsg(''), 5000);
    }
  };

  const handleUpdateStockPrice = async (prodId: string) => {
    try {
      const ok = await onUpdateProductStockPrice(prodId, editStockValue, editPriceValue);
      if (ok) {
        setEditingProdId(null);
      }
    } catch {
      alert('Error updating product stock/price.');
    }
  };

  return (
    <div id="admin-panel-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fade-in space-y-8">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between items-center border-b pb-4 gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-coffee-dark flex items-center gap-2">
            <Shield className="w-8 h-8 text-coffee-gold" /> Admin Console
          </h1>
          <p className="text-xs text-gray-400 mt-1">Manage single-origins cataloging, shipments fulfillment, customer support queries, and newsletter logs.</p>
        </div>
        <button
          onClick={() => setPage('dashboard')}
          className="px-4 py-2 bg-coffee-cream hover:bg-coffee-dark hover:text-white text-coffee-dark font-bold text-xs uppercase rounded-xl transition-all shadow-sm cursor-pointer"
        >
          Return to Account Dashboard
        </button>
      </div>

      {/* Financial Sourcing Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-coffee-gold/10 rounded-2xl p-4 sm:p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Gross Sourced Revenue</p>
            <p className="text-lg sm:text-xl font-bold text-coffee-dark font-mono mt-0.5">${totalRevenue.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white border border-coffee-gold/10 rounded-2xl p-4 sm:p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-coffee-cream text-coffee-gold rounded-xl">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider font-semibold">Total Orders Filed</p>
            <p className="text-lg sm:text-xl font-bold text-coffee-dark font-mono mt-0.5">{orders.length}</p>
          </div>
        </div>

        <div className="bg-white border border-coffee-gold/10 rounded-2xl p-4 sm:p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Average Order Ticket</p>
            <p className="text-lg sm:text-xl font-bold text-coffee-dark font-mono mt-0.5">${avgOrderValue.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white border border-coffee-gold/10 rounded-2xl p-4 sm:p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-rose-50 text-rose-500 rounded-xl">
            <Package className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Pending Roast Queues</p>
            <p className="text-lg sm:text-xl font-bold text-coffee-dark font-mono mt-0.5">{pendingOrders}</p>
          </div>
        </div>
      </div>

      {/* Main Console section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Tabs Nav */}
        <aside className="lg:col-span-3 bg-white border border-coffee-gold/10 rounded-2xl p-4 shadow-sm space-y-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase flex items-center gap-2.5 cursor-pointer ${
              activeTab === 'orders' ? 'bg-coffee-cream text-coffee-gold' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <ShoppingBag className="w-4.5 h-4.5" /> Order Fulfillment ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase flex items-center gap-2.5 cursor-pointer ${
              activeTab === 'products' ? 'bg-coffee-cream text-coffee-gold' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <Coffee className="w-4.5 h-4.5" /> Inventory Catalog ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase flex items-center gap-2.5 cursor-pointer ${
              activeTab === 'contacts' ? 'bg-coffee-cream text-coffee-gold' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <MessageSquare className="w-4.5 h-4.5" /> Inquiries Log ({contactInquiries.length})
          </button>
          <button
            onClick={() => setActiveTab('newsletters')}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase flex items-center gap-2.5 cursor-pointer ${
              activeTab === 'newsletters' ? 'bg-coffee-cream text-coffee-gold' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <Mail className="w-4.5 h-4.5" /> Newsletters ({newsletterEmails.length})
          </button>
        </aside>

        {/* Tab contents panel */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* TAB 1: ORDER FULFILLMENT */}
          {activeTab === 'orders' && (
            <div className="bg-white rounded-2xl border border-coffee-gold/10 p-5 shadow-sm space-y-4">
              <h3 className="font-serif text-lg font-bold text-coffee-dark border-b pb-2">Invoices Shipment Fulfillment</h3>
              
              {orders.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-gray-500 border-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b text-[10px] font-bold text-gray-400 uppercase">
                        <th className="p-3">Order ID</th>
                        <th className="p-3">Recipient</th>
                        <th className="p-3">Items Purchased</th>
                        <th className="p-3">Total Charged</th>
                        <th className="p-3 text-right">Roast Shipment Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {orders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-gray-50/50">
                          <td className="p-3 font-mono font-bold text-coffee-gold">{ord.id}</td>
                          <td className="p-3">
                            <p className="font-bold text-coffee-dark">{ord.customerName}</p>
                            <p className="text-[10px] font-mono text-gray-400">{ord.email}</p>
                          </td>
                          <td className="p-3">
                            <ul className="space-y-0.5">
                              {ord.items.map((it, idx) => (
                                <li key={idx} className="truncate max-w-[200px] text-[11px] font-medium">
                                  {it.productName} ({it.weight}) × {it.quantity}
                                </li>
                              ))}
                            </ul>
                          </td>
                          <td className="p-3 font-mono font-bold text-coffee-dark">${ord.total.toFixed(2)}</td>
                          <td className="p-3 text-right">
                            <select
                              value={ord.status}
                              onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value)}
                              className="bg-coffee-cream border border-coffee-gold/25 rounded-xl p-1.5 font-bold text-[11px] text-coffee-dark focus:outline-none cursor-pointer"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Processing">Processing</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-xs text-gray-400 italic py-6 text-center">No orders filed yet.</p>
              )}
            </div>
          )}

          {/* TAB 2: INVENTORY CATALOG */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              
              {/* Product Listing and Stock update Table */}
              <div className="bg-white rounded-2xl border border-coffee-gold/10 p-5 shadow-sm space-y-4">
                <h3 className="font-serif text-lg font-bold text-coffee-dark border-b pb-2">Active Products Inventory</h3>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-gray-500 border-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b text-[10px] font-bold text-gray-400 uppercase">
                        <th className="p-3">Visuals</th>
                        <th className="p-3">Coffee Name</th>
                        <th className="p-3">Origin / Category</th>
                        <th className="p-3">Price</th>
                        <th className="p-3">Units in Stock</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {products.map((p) => (
                        <tr key={p.id} className="hover:bg-gray-50/50">
                          <td className="p-3">
                            <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-lg border" />
                          </td>
                          <td className="p-3">
                            <p className="font-bold text-coffee-dark">{p.name}</p>
                            <span className="text-[10px] uppercase font-mono text-coffee-gold font-bold">{p.roastLevel} Roast</span>
                          </td>
                          <td className="p-3">
                            <p className="font-bold">{p.origin}</p>
                            <p className="text-[10px] text-gray-400">{p.categoryId.replace('cat-', '')}</p>
                          </td>
                          <td className="p-3">
                            {editingProdId === p.id ? (
                              <input
                                type="number"
                                step="0.5"
                                value={editPriceValue}
                                onChange={(e) => setEditPriceValue(Number(e.target.value))}
                                className="w-16 bg-white border rounded p-1 font-mono text-xs focus:outline-none"
                              />
                            ) : (
                              <span className="font-mono font-bold text-coffee-dark">${p.price.toFixed(2)}</span>
                            )}
                          </td>
                          <td className="p-3">
                            {editingProdId === p.id ? (
                              <input
                                type="number"
                                value={editStockValue}
                                onChange={(e) => setEditStockValue(Number(e.target.value))}
                                className="w-16 bg-white border rounded p-1 font-mono text-xs focus:outline-none"
                              />
                            ) : (
                              <span className={`font-mono font-semibold ${p.stockCount === 0 ? 'text-rose-500 font-bold' : 'text-gray-600'}`}>
                                {p.stockCount} units
                              </span>
                            )}
                          </td>
                          <td className="p-3 text-right">
                            {editingProdId === p.id ? (
                              <button
                                onClick={() => handleUpdateStockPrice(p.id)}
                                className="p-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg shadow-sm transition-colors cursor-pointer"
                                aria-label="Save Stock Price"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  setEditingProdId(p.id);
                                  setEditStockValue(p.stockCount);
                                  setEditPriceValue(p.price);
                                }}
                                className="px-2.5 py-1 bg-coffee-cream hover:bg-coffee-gold hover:text-coffee-dark text-coffee-dark rounded-lg text-[10px] font-bold transition-all cursor-pointer"
                              >
                                Edit Stock
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Add New Product Form */}
              <form onSubmit={handleCreateProduct} className="bg-white rounded-2xl border border-coffee-gold/15 p-6 shadow-md space-y-4">
                <h3 className="font-serif text-lg font-bold text-coffee-dark border-b pb-2 flex items-center gap-1.5">
                  <Plus className="w-5 h-5 text-coffee-gold" /> Catalog New Specialty Product
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">Product Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Guatemala Bourbon Microlot"
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">Price (USD)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(Number(e.target.value))}
                      className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none font-mono"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">Initial Stock (units)</label>
                    <input
                      type="number"
                      value={newProdStock}
                      onChange={(e) => setNewProdStock(Number(e.target.value))}
                      className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none font-mono"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">Origin Country / Region</label>
                    <input
                      type="text"
                      placeholder="e.g. Costa Rica"
                      value={newProdOrigin}
                      onChange={(e) => setNewProdOrigin(e.target.value)}
                      className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">Roast Profile</label>
                    <select
                      value={newProdRoast}
                      onChange={(e) => setNewProdRoast(e.target.value)}
                      className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none cursor-pointer"
                    >
                      <option value="Light">Light</option>
                      <option value="Medium">Medium</option>
                      <option value="Dark">Dark</option>
                      <option value="None">None (Brewing gear/Accessories)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">Product Category</label>
                    <select
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(e.target.value)}
                      className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none cursor-pointer"
                    >
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">Image URL</label>
                    <input
                      type="text"
                      value={newProdImage}
                      onChange={(e) => setNewProdImage(e.target.value)}
                      className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">Description</label>
                    <input
                      type="text"
                      value={newProdDesc}
                      onChange={(e) => setNewProdDesc(e.target.value)}
                      className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={addingProduct}
                  className="px-5 py-3 bg-coffee-dark hover:bg-coffee-gold hover:text-coffee-dark text-white rounded-xl text-xs font-bold uppercase cursor-pointer shadow active:scale-95 transition-all"
                >
                  {addingProduct ? 'Adding Product...' : 'Catalog Product'}
                </button>

                {successMsg && (
                  <p className="text-xs font-bold text-emerald-600 mt-2">{successMsg}</p>
                )}
              </form>

            </div>
          )}

          {/* TAB 3: CONTACT INQUIRIES */}
          {activeTab === 'contacts' && (
            <div className="bg-white rounded-2xl border border-coffee-gold/10 p-5 shadow-sm space-y-4">
              <h3 className="font-serif text-lg font-bold text-coffee-dark border-b pb-2">Customer Support Log Inquiries</h3>
              
              {contactInquiries.length > 0 ? (
                <div className="space-y-4">
                  {contactInquiries.map((ci) => (
                    <div key={ci.id} className="border border-gray-100 rounded-xl p-4 space-y-2 relative shadow-sm">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs font-bold text-coffee-dark">{ci.name} <span className="font-mono text-gray-400 font-medium">({ci.email})</span></p>
                          <p className="text-[10px] text-gray-400 font-mono mt-0.5">{new Date(ci.createdAt).toLocaleDateString()} at {new Date(ci.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                        </div>
                        <button
                          onClick={() => onClearContactInquiry(ci.id)}
                          className="px-2.5 py-1 bg-stone-100 hover:bg-rose-50 hover:text-rose-600 rounded-lg text-[10px] font-bold cursor-pointer transition-colors"
                        >
                          Resolve Inquiry
                        </button>
                      </div>
                      <p className="text-xs font-bold text-coffee-medium">Subject: {ci.subject}</p>
                      <p className="text-xs text-gray-500 leading-relaxed italic bg-gray-50 p-3 rounded-lg border border-gray-100">
                        "{ci.message}"
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-400 italic py-6 text-center">No customer support inquiries registered in log.</p>
              )}
            </div>
          )}

          {/* TAB 4: NEWSLETTERS */}
          {activeTab === 'newsletters' && (
            <div className="bg-white rounded-2xl border border-coffee-gold/10 p-5 shadow-sm space-y-4">
              <h3 className="font-serif text-lg font-bold text-coffee-dark border-b pb-2">Newsletter Subscriptions</h3>
              
              {newsletterEmails.length > 0 ? (
                <div className="space-y-1 max-h-96 overflow-y-auto">
                  {newsletterEmails.map((email, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 border-b last:border-b-0 text-xs hover:bg-gray-50">
                      <span className="font-mono text-coffee-dark font-medium">{email}</span>
                      <span className="text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded font-bold">● Active Subscriber</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-400 italic py-6 text-center">No newsletter subscriptions filed yet.</p>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
