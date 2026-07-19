/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User as UserIcon, Lock, ShoppingBag, Heart, Edit3, Save, Eye, CheckCircle2, ChevronRight, Compass } from 'lucide-react';
import { User, Order, Product } from '../types';
import ProductCard from '../components/ProductCard';

interface DashboardViewProps {
  currentUser: User | null;
  orders: Order[];
  wishlist: Product[];
  onLogin: (email: string, pass: string) => Promise<{ success: boolean; message: string }>;
  onRegister: (data: any) => Promise<{ success: boolean; message: string }>;
  onUpdateProfile: (data: any) => Promise<boolean>;
  onAddToCart: (product: Product, quantity: number, weight: string) => void;
  onToggleWishlist: (productId: string) => void;
  wishlistedIds: string[];
  setPage: (page: string, extra?: any) => void;
}

export default function DashboardView({
  currentUser,
  orders,
  wishlist,
  onLogin,
  onRegister,
  onUpdateProfile,
  onAddToCart,
  onToggleWishlist,
  wishlistedIds,
  setPage
}: DashboardViewProps) {
  // Navigation inside dashboard
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist'>('orders');

  // Auth Forms State
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  // Profile Edit states
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    street: currentUser?.address?.street || '',
    city: currentUser?.address?.city || '',
    state: currentUser?.address?.state || '',
    postalCode: currentUser?.address?.postalCode || '',
    country: currentUser?.address?.country || 'USA'
  });

  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');

  // Handle Login submission
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAuthError('');
    setAuthSuccess('');

    try {
      if (authMode === 'login') {
        const res = await onLogin(email, password);
        if (!res.success) {
          setAuthError(res.message);
        }
      } else if (authMode === 'register') {
        const res = await onRegister({ name, email, password, phone });
        if (res.success) {
          setAuthSuccess('Registration successful! Logging you in...');
        } else {
          setAuthError(res.message);
        }
      } else if (authMode === 'forgot') {
        // Mock Forgot Password flow
        setAuthSuccess('Instructions to reset your password have been dispatched to your email.');
        setEmail('');
      }
    } catch {
      setAuthError('Connection issue. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Profile Edit handler
  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setProfileSuccessMsg('');

    const payload = {
      name: profileForm.name,
      phone: profileForm.phone,
      address: {
        street: profileForm.street,
        city: profileForm.city,
        state: profileForm.state,
        postalCode: profileForm.postalCode,
        country: profileForm.country
      }
    };

    try {
      const ok = await onUpdateProfile(payload);
      if (ok) {
        setProfileSuccessMsg('Profile changes committed successfully!');
        setIsEditingProfile(false);
      } else {
        setProfileSuccessMsg('Could not update profile info.');
      }
    } catch {
      setProfileSuccessMsg('Error communicating with profile server.');
    } finally {
      setLoading(false);
      setTimeout(() => setProfileSuccessMsg(''), 5000);
    }
  };

  const handleProfileInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setProfileForm({ ...profileForm, [e.target.name]: e.target.value });
  };

  // Timeline Tracker visualizer helper
  const renderStatusTimeline = (status: string) => {
    const stages = ['Pending', 'Processing', 'Shipped', 'Delivered'];
    const currentIdx = stages.indexOf(status);
    
    return (
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase text-gray-400">
          <span>Timeline Tracking</span>
          <span className="text-coffee-gold bg-coffee-cream px-2 py-0.5 rounded font-semibold border">{status}</span>
        </div>
        <div className="relative flex items-center justify-between">
          {/* Connector Line */}
          <div className="absolute left-2 right-2 top-3 h-0.5 bg-gray-200 z-0" />
          <div
            className="absolute left-2 top-3 h-0.5 bg-coffee-gold z-0 transition-all duration-700"
            style={{ width: `${(currentIdx / (stages.length - 1)) * 100}%` }}
          />

          {stages.map((stage, sIdx) => {
            const isCompleted = sIdx <= currentIdx;
            const isCurrent = sIdx === currentIdx;
            return (
              <div key={stage} className="relative z-10 flex flex-col items-center">
                <div
                  className={`w-6.5 h-6.5 rounded-full flex items-center justify-center border-2 transition-all ${
                    isCompleted
                      ? 'bg-coffee-dark border-coffee-dark text-white shadow-sm'
                      : 'bg-white border-gray-200 text-gray-400'
                  } ${isCurrent ? 'ring-2 ring-coffee-gold scale-110' : ''}`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span className={`text-[9px] font-bold uppercase mt-1.5 ${isCompleted ? 'text-coffee-dark' : 'text-gray-400'}`}>
                  {stage}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // ========================================================
  // NOT LOGGED IN AUTH FORMS
  // ========================================================
  if (!currentUser) {
    return (
      <div id="auth-forms" className="max-w-md mx-auto px-4 py-12 animate-fade-in">
        <div className="bg-white rounded-3xl border border-coffee-gold/15 p-8 shadow-xl space-y-6">
          {/* Brand header */}
          <div className="text-center space-y-2">
            <span className="font-serif text-2xl font-bold text-coffee-dark">Brew Haven Account</span>
            <p className="text-xs text-gray-400">
              {authMode === 'login' && 'Enter your coordinates to sign in to your dashboard.'}
              {authMode === 'register' && 'Enter details to open a direct roastery customer account.'}
              {authMode === 'forgot' && 'Provide your email address to recover your account.'}
            </p>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {authMode === 'register' && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-gray-500">Your Name</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-coffee-cream/45 border rounded-xl py-3 pl-10 pr-4 text-xs focus:outline-none focus:border-coffee-gold"
                    required
                  />
                  <UserIcon className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-gray-500">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-coffee-cream/45 border rounded-xl py-3 pl-10 pr-4 text-xs focus:outline-none focus:border-coffee-gold"
                  required
                />
                <span className="absolute left-3 top-3.5 text-gray-400 text-xs">@</span>
              </div>
            </div>

            {authMode !== 'forgot' && (
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold uppercase text-gray-500">Password</label>
                  {authMode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setAuthMode('forgot')}
                      className="text-[10px] font-semibold text-coffee-gold hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-coffee-cream/45 border rounded-xl py-3 pl-10 pr-4 text-xs focus:outline-none focus:border-coffee-gold"
                    required
                  />
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                </div>
              </div>
            )}

            {authMode === 'register' && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-gray-500">Phone (Optional)</label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-coffee-cream/45 border rounded-xl p-3 text-xs focus:outline-none focus:border-coffee-gold"
                />
              </div>
            )}

            {authError && (
              <p className="text-xs font-bold text-rose-500 bg-rose-50 rounded-lg p-3 border border-rose-100 text-center">
                {authError}
              </p>
            )}

            {authSuccess && (
              <p className="text-xs font-bold text-emerald-600 bg-emerald-50 rounded-lg p-3 border border-emerald-100 text-center">
                {authSuccess}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-coffee-dark hover:bg-coffee-gold hover:text-coffee-dark text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer shadow-md disabled:opacity-50"
            >
              {loading
                ? 'Authenticating...'
                : authMode === 'login'
                ? 'Sign In To Dashboard'
                : authMode === 'register'
                ? 'Register Account'
                : 'Send Recovery Email'}
            </button>
          </form>

          {/* Form switch trigger */}
          <div className="border-t border-gray-100 pt-4 text-center text-xs font-medium text-gray-500">
            {authMode === 'login' ? (
              <p>
                Don't have a Brew Haven account?{' '}
                <button onClick={() => { setAuthMode('register'); setAuthError(''); }} className="text-coffee-gold font-bold hover:underline">
                  Sign Up Here
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button onClick={() => { setAuthMode('login'); setAuthError(''); }} className="text-coffee-gold font-bold hover:underline">
                  Sign In Here
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ========================================================
  // DASHBOARD LANDING VIEW (LOGGED IN)
  // ========================================================
  return (
    <div id="dashboard-landing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fade-in space-y-8">
      
      {/* Header welcome */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-b pb-4 gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-coffee-dark">Customer Account Dashboard</h1>
          <p className="text-xs text-gray-400 mt-1">Hello, <span className="font-bold text-coffee-medium">{currentUser.name}</span>! Track and review your specialty roastery orders here.</p>
        </div>
        {currentUser.role === 'admin' && (
          <button
            onClick={() => setPage('admin')}
            className="px-5 py-2.5 bg-coffee-gold hover:bg-coffee-dark hover:text-white text-coffee-dark font-bold text-xs uppercase rounded-xl transition-all shadow-sm"
          >
            Access Admin Console
          </button>
        )}
      </div>

      {/* Grid: 3 cols layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Navigation Sidebar Panel */}
        <aside className="lg:col-span-3 bg-white rounded-2xl border border-coffee-gold/10 p-5 shadow-sm space-y-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left px-3.5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-colors cursor-pointer ${
              activeTab === 'orders' ? 'bg-coffee-cream text-coffee-gold' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <ShoppingBag className="w-4.5 h-4.5" /> Order Histories ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('wishlist')}
            className={`w-full text-left px-3.5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-colors cursor-pointer ${
              activeTab === 'wishlist' ? 'bg-coffee-cream text-coffee-gold' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <Heart className="w-4.5 h-4.5" /> Saved Wishlist ({wishlist.length})
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left px-3.5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-colors cursor-pointer ${
              activeTab === 'profile' ? 'bg-coffee-cream text-coffee-gold' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <UserIcon className="w-4.5 h-4.5" /> Account Profile
          </button>
        </aside>

        {/* Tab display sections */}
        <section className="lg:col-span-9 space-y-6">
          
          {/* TAB 1: ORDER HISTORIES */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-coffee-dark">Your Order History</h3>

              {orders.length > 0 ? (
                <div className="space-y-5">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="bg-white rounded-2xl border border-coffee-gold/10 p-5 sm:p-6 shadow-sm space-y-5"
                    >
                      {/* Top bar info */}
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-gray-50 pb-4">
                        <div className="text-xs">
                          <p className="font-bold text-coffee-dark">Order ID: <span className="font-mono text-coffee-gold">{ord.id}</span></p>
                          <p className="text-gray-400 mt-0.5">Placed: {new Date(ord.createdAt).toLocaleDateString()} at {new Date(ord.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                        </div>
                        <div className="text-right sm:text-right">
                          <p className="text-[10px] text-gray-400 font-bold uppercase">Total Charged</p>
                          <p className="text-sm font-bold text-coffee-dark font-mono mt-0.5">${ord.total.toFixed(2)}</p>
                        </div>
                      </div>

                      {/* Items Row */}
                      <div className="space-y-3.5">
                        {ord.items.map((item, i) => (
                          <div key={i} className="flex items-center gap-4">
                            <img src={item.productImage} alt={item.productName} className="w-12 h-12 object-cover rounded-xl border shrink-0 bg-gray-50" />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-bold text-coffee-charcoal truncate">{item.productName}</h4>
                              <p className="text-[10px] text-gray-500">{item.weight} • Qty: {item.quantity}</p>
                            </div>
                            <span className="text-xs font-bold font-mono text-coffee-dark">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Status Visual Timeline Tracker */}
                      {renderStatusTimeline(ord.status)}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-coffee-gold/10 rounded-2xl p-12 text-center max-w-sm mx-auto space-y-4">
                  <ShoppingBag className="w-8 h-8 text-coffee-gold/50 mx-auto" />
                  <p className="text-xs text-gray-500 leading-relaxed">You haven't placed any coffee orders yet. Let's find your first brew!</p>
                  <button onClick={() => setPage('shop')} className="px-5 py-2.5 bg-coffee-dark text-white rounded-xl text-xs font-bold cursor-pointer">Start Shopping</button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: SAVED WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-coffee-dark">Your Favorited Beans</h3>

              {wishlist.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlist.map((prod) => (
                    <ProductCard
                      key={prod.id}
                      product={prod}
                      onAddToCart={onAddToCart}
                      onToggleWishlist={onToggleWishlist}
                      isWishlisted={wishlistedIds.includes(prod.id)}
                      onQuickView={(p) => setPage('product-detail', { slug: p.slug })}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-coffee-gold/10 rounded-2xl p-12 text-center max-w-sm mx-auto space-y-4">
                  <Heart className="w-8 h-8 text-rose-300 mx-auto" />
                  <p className="text-xs text-gray-500 leading-relaxed">Your wishlist is currently empty. Click the heart icons on beans to save them here.</p>
                  <button onClick={() => setPage('shop')} className="px-5 py-2.5 bg-coffee-dark text-white rounded-xl text-xs font-bold cursor-pointer">Find Specialty Coffees</button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ACCOUNT PROFILE EDITOR */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b pb-2">
                <h3 className="font-serif text-xl font-bold text-coffee-dark">Profile Credentials</h3>
                <button
                  onClick={() => setIsEditingProfile(!isEditingProfile)}
                  className="text-xs font-semibold text-coffee-gold hover:text-coffee-medium flex items-center gap-1 cursor-pointer"
                >
                  {isEditingProfile ? 'Cancel' : <><Edit3 className="w-3.5 h-3.5" /> Edit details</>}
                </button>
              </div>

              {profileSuccessMsg && (
                <p className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-center">
                  {profileSuccessMsg}
                </p>
              )}

              {isEditingProfile ? (
                /* Edit Form */
                <form onSubmit={handleProfileSave} className="bg-white rounded-2xl border border-coffee-gold/10 p-5 sm:p-6 space-y-4 shadow-sm animate-fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={profileForm.name}
                        onChange={handleProfileInputChange}
                        className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={profileForm.phone}
                        onChange={handleProfileInputChange}
                        className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Street Address</label>
                      <input
                        type="text"
                        name="street"
                        value={profileForm.street}
                        onChange={handleProfileInputChange}
                        className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none"
                        placeholder="123 Coffee Ln"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">City</label>
                      <input
                        type="text"
                        name="city"
                        value={profileForm.city}
                        onChange={handleProfileInputChange}
                        className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">State / Province</label>
                      <input
                        type="text"
                        name="state"
                        value={profileForm.state}
                        onChange={handleProfileInputChange}
                        className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Postal Code (Zip)</label>
                      <input
                        type="text"
                        name="postalCode"
                        value={profileForm.postalCode}
                        onChange={handleProfileInputChange}
                        className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Country</label>
                      <select
                        name="country"
                        value={profileForm.country}
                        onChange={handleProfileInputChange}
                        className="w-full bg-gray-50 border rounded-xl p-2.5 text-xs focus:outline-none cursor-pointer"
                      >
                        <option value="USA">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="UK">United Kingdom</option>
                        <option value="Australia">Australia</option>
                        <option value="Germany">Germany</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-3 bg-coffee-dark hover:bg-coffee-gold hover:text-coffee-dark text-white rounded-xl text-xs font-bold uppercase flex items-center gap-1.5 cursor-pointer shadow transition-all active:scale-95"
                  >
                    <Save className="w-4 h-4" /> Save Profile Details
                  </button>
                </form>
              ) : (
                /* Static details display */
                <div className="bg-white rounded-2xl border border-coffee-gold/10 p-5 sm:p-6 space-y-4 shadow-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-gray-400 font-semibold uppercase">Account Name</p>
                      <p className="font-bold text-coffee-dark mt-0.5">{currentUser.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 font-semibold uppercase">Email Address</p>
                      <p className="font-bold text-coffee-dark mt-0.5 font-mono">{currentUser.email}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 font-semibold uppercase">Telephone</p>
                      <p className="font-bold text-coffee-dark mt-0.5">{currentUser.phone || 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 font-semibold uppercase">Account Role</p>
                      <p className="font-bold text-coffee-gold uppercase mt-0.5 text-[10px] bg-coffee-cream px-2 py-0.5 rounded border inline-block">{currentUser.role}</p>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-xs text-gray-400 font-semibold uppercase">Default Shipping Address</p>
                    {currentUser.address?.street ? (
                      <p className="text-xs text-coffee-dark font-medium mt-1 leading-relaxed">
                        {currentUser.address.street} <br />
                        {currentUser.address.city}, {currentUser.address.state} {currentUser.address.postalCode} <br />
                        {currentUser.address.country}
                      </p>
                    ) : (
                      <p className="text-xs text-gray-400 italic mt-1">No default delivery address configured yet. Click edit to set one.</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

        </section>

      </div>
    </div>
  );
}
