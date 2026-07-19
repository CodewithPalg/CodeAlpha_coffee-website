/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Coffee, ShoppingCart, Heart, User, Search, Menu, X, Settings, ArrowRight } from 'lucide-react';
import { Product, User as UserType } from '../types';

interface HeaderProps {
  currentPage: string;
  setPage: (page: string, extra?: any) => void;
  cartCount: number;
  wishlistCount: number;
  currentUser: UserType | null;
  onLogout: () => void;
  products: Product[];
}

export default function Header({
  currentPage,
  setPage,
  cartCount,
  wishlistCount,
  currentUser,
  onLogout,
  products
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState<Product[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search suggestions on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Update suggestions when query changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchSuggestions([]);
      return;
    }
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.flavorNotes.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()))
    ).slice(0, 5);
    setSearchSuggestions(filtered);
  }, [searchQuery, products]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setPage('shop', { search: searchQuery });
      setIsSearchFocused(false);
    }
  };

  const handleSuggestionClick = (product: Product) => {
    setSearchQuery('');
    setIsSearchFocused(false);
    setPage('product-detail', { slug: product.slug });
  };

  const linkClass = (page: string) =>
    `text-sm font-medium tracking-wider uppercase transition-all duration-200 cursor-pointer py-1 ${
      currentPage === page ? 'text-coffee-dark border-b-2 border-coffee-gold font-bold' : 'text-coffee-medium hover:text-coffee-dark'
    }`;

  const mobileLinkClass = (page: string) =>
    `block text-base font-medium py-2 px-3 rounded-xl hover:bg-coffee-cream hover:text-coffee-dark cursor-pointer transition-colors ${
      currentPage === page ? 'text-coffee-dark bg-coffee-cream font-bold' : 'text-coffee-medium'
    }`;

  return (
    <header id="app-header" className="sticky top-0 z-40 w-full bg-white/75 backdrop-blur-md border-b border-coffee-dark/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div onClick={() => setPage('home')} className="flex items-center gap-2.5 cursor-pointer group">
            <div className="w-10 h-10 bg-coffee-dark rounded-full flex items-center justify-center text-coffee-gold group-hover:scale-105 transition-transform duration-300 shadow-lg shadow-coffee-dark/20">
              <Coffee className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-coffee-dark">BREW HAVEN</span>
              <span className="block text-[9px] uppercase font-mono tracking-widest text-coffee-gold -mt-1">Specialty Coffee</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <span onClick={() => setPage('home')} className={linkClass('home')}>HOME</span>
            <span onClick={() => setPage('shop')} className={linkClass('shop')}>SHOP</span>
            <span onClick={() => setPage('booking')} className={linkClass('booking')}>BOOKINGS</span>
            <span onClick={() => setPage('blog')} className={linkClass('blog')}>BLOG</span>
            <span onClick={() => setPage('about')} className={linkClass('about')}>ABOUT</span>
            <span onClick={() => setPage('contact')} className={linkClass('contact')}>CONTACT</span>
            <span onClick={() => setPage('faq')} className={linkClass('faq')}>FAQ</span>
          </nav>

          {/* Search Bar - Desktop */}
          <div ref={searchRef} className="hidden lg:block relative max-w-xs w-full">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search premium beans..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="w-full bg-coffee-cream/40 border border-coffee-dark/10 rounded-full py-2 pl-4 pr-10 text-sm focus:outline-none focus:border-coffee-gold focus:ring-1 focus:ring-coffee-gold text-coffee-charcoal placeholder-coffee-medium/60 transition-all"
              />
              <button type="submit" className="absolute right-3 top-2.5 text-coffee-medium hover:text-coffee-dark transition-colors">
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Live Search Suggestions dropdown */}
            {isSearchFocused && searchSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-4 py-2 border-b bg-gray-50/50">Suggestions</p>
                <div className="max-h-72 overflow-y-auto">
                  {searchSuggestions.map((prod) => (
                    <div
                      key={prod.id}
                      onClick={() => handleSuggestionClick(prod)}
                      className="flex items-center gap-3 p-3 hover:bg-coffee-cream/40 cursor-pointer transition-colors border-b last:border-b-0 border-gray-50"
                    >
                      <img src={prod.image} alt={prod.name} className="w-10 h-10 object-cover rounded-lg" referrerPolicy="no-referrer" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-coffee-charcoal truncate">{prod.name}</p>
                        <p className="text-[10px] text-gray-500 truncate">{prod.origin} • {prod.roastLevel} Roast</p>
                      </div>
                      <div className="text-xs font-bold text-coffee-gold">${prod.price.toFixed(2)}</div>
                    </div>
                  ))}
                </div>
                <div 
                  onClick={() => { setPage('shop', { search: searchQuery }); setIsSearchFocused(false); }}
                  className="p-2 text-center text-xs font-medium text-coffee-medium hover:text-coffee-gold bg-coffee-cream/20 cursor-pointer flex items-center justify-center gap-1 border-t"
                >
                  See all results <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            )}
          </div>

          {/* User Icons Panel */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Wishlist Button */}
            <button
              onClick={() => setPage('wishlist')}
              className="p-2 text-coffee-dark hover:text-rose-500 transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5.5 h-5.5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setPage('cart')}
              className="p-2 text-coffee-dark hover:text-coffee-gold transition-colors relative"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-5.5 h-5.5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-coffee-gold text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Dashboard / Profile / Login Icon */}
            {currentUser ? (
              <div className="relative group">
                <button
                  onClick={() => setPage('dashboard')}
                  className="flex items-center gap-1 p-2 text-coffee-dark hover:text-coffee-gold transition-colors"
                >
                  <User className="w-5.5 h-5.5" />
                  <span className="hidden sm:inline text-xs font-semibold max-w-24 truncate">{currentUser.name}</span>
                </button>
                <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-xl border border-gray-100 py-2 w-48 hidden group-hover:block hover:block transition-all">
                  <div className="px-4 py-2 border-b border-gray-50">
                    <p className="text-xs font-bold text-coffee-charcoal truncate">{currentUser.name}</p>
                    <p className="text-[10px] text-gray-500 truncate">{currentUser.email}</p>
                  </div>
                  {currentUser.role === 'admin' && (
                    <button
                      onClick={() => setPage('admin')}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-coffee-medium hover:bg-coffee-cream/40 flex items-center gap-2"
                    >
                      <Settings className="w-4 h-4" /> Admin Console
                    </button>
                  )}
                  <button
                    onClick={() => setPage('dashboard')}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-coffee-medium hover:bg-coffee-cream/40"
                  >
                    My Dashboard
                  </button>
                  <button
                    onClick={onLogout}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-rose-500 hover:bg-rose-50/50 border-t border-gray-50"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setPage('dashboard')}
                className="p-2 text-coffee-dark hover:text-coffee-gold transition-colors flex items-center gap-1"
                aria-label="User Account"
              >
                <User className="w-5.5 h-5.5" />
                <span className="hidden sm:inline text-xs font-semibold">Sign In</span>
              </button>
            )}

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 md:hidden text-coffee-dark hover:text-coffee-gold transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-coffee-gold/20 bg-white p-4 animate-slide-up shadow-inner">
          <div className="mb-4">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search premium beans..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-coffee-cream/50 border border-coffee-gold/30 rounded-lg py-2 pl-4 pr-10 text-sm focus:outline-none"
              />
              <button type="submit" className="absolute right-3 top-2.5 text-coffee-medium">
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>
          <nav className="space-y-1">
            <span onClick={() => { setPage('home'); setIsMobileMenuOpen(false); }} className={mobileLinkClass('home')}>Home</span>
            <span onClick={() => { setPage('shop'); setIsMobileMenuOpen(false); }} className={mobileLinkClass('shop')}>Shop</span>
            <span onClick={() => { setPage('booking'); setIsMobileMenuOpen(false); }} className={mobileLinkClass('booking')}>Book Appointment</span>
            <span onClick={() => { setPage('blog'); setIsMobileMenuOpen(false); }} className={mobileLinkClass('blog')}>Blog</span>
            <span onClick={() => { setPage('about'); setIsMobileMenuOpen(false); }} className={mobileLinkClass('about')}>About Us</span>
            <span onClick={() => { setPage('contact'); setIsMobileMenuOpen(false); }} className={mobileLinkClass('contact')}>Contact</span>
            <span onClick={() => { setPage('faq'); setIsMobileMenuOpen(false); }} className={mobileLinkClass('faq')}>FAQ</span>
          </nav>
        </div>
      )}
    </header>
  );
}
