/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Search, SlidersHorizontal, Check, RefreshCw, Star } from 'lucide-react';
import { Product, Category } from '../types';
import ProductCard from '../components/ProductCard';

interface ShopViewProps {
  products: Product[];
  categories: Category[];
  searchParams?: { search?: string; category?: string };
  onAddToCart: (product: Product, quantity: number, weight: string) => void;
  onToggleWishlist: (productId: string) => void;
  wishlistedIds: string[];
  onQuickView: (product: Product) => void;
}

export default function ShopView({
  products,
  categories,
  searchParams,
  onAddToCart,
  onToggleWishlist,
  wishlistedIds,
  onQuickView
}: ShopViewProps) {
  // Filters State
  const [searchQuery, setSearchQuery] = useState(searchParams?.search || '');
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams?.category || 'all');
  const [selectedRoast, setSelectedRoast] = useState<string>('all');
  const [selectedOrigin, setSelectedOrigin] = useState<string>('all');
  const [selectedWeight, setSelectedWeight] = useState<string>('all');
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(60);
  const [selectedAvailability, setSelectedAvailability] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sync external search parameters
  useEffect(() => {
    if (searchParams?.search !== undefined) {
      setSearchQuery(searchParams.search);
    }
    if (searchParams?.category !== undefined) {
      setSelectedCategory(searchParams.category);
    }
  }, [searchParams]);

  // Extract unique values for filter dropdowns from products
  const origins = useMemo(() => {
    const list = products.map(p => p.origin.split(' ')[0].replace('(', '').replace(')', ''));
    return Array.from(new Set(list)).sort();
  }, [products]);

  const weights = useMemo(() => {
    const list = products.map(p => p.weight);
    return Array.from(new Set(list)).sort();
  }, [products]);

  // Reset filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedRoast('all');
    setSelectedOrigin('all');
    setSelectedWeight('all');
    setSelectedRating(0);
    setMaxPrice(60);
    setSelectedAvailability('all');
    setSortBy('featured');
  };

  // Main filter and sort computation
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // 1. Search Query Filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.origin.toLowerCase().includes(query) ||
          p.roastLevel.toLowerCase().includes(query) ||
          p.flavorNotes.some(note => note.toLowerCase().includes(query))
      );
    }

    // 2. Category Filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.categoryId === selectedCategory);
    }

    // 3. Roast Filter
    if (selectedRoast !== 'all') {
      result = result.filter(p => p.roastLevel === selectedRoast);
    }

    // 4. Origin Filter
    if (selectedOrigin !== 'all') {
      result = result.filter(p => p.origin.toLowerCase().includes(selectedOrigin.toLowerCase()));
    }

    // 5. Weight Filter
    if (selectedWeight !== 'all') {
      result = result.filter(p => p.weight === selectedWeight);
    }

    // 6. Rating Filter
    if (selectedRating > 0) {
      result = result.filter(p => p.rating >= selectedRating);
    }

    // 7. Price Filter (using final calculated price including discounts)
    result = result.filter(p => {
      const finalPrice = p.discountPrice || p.price;
      return finalPrice <= maxPrice;
    });

    // 8. Availability Filter
    if (selectedAvailability !== 'all') {
      result = result.filter(p => p.stockStatus === selectedAvailability);
    }

    // 9. Sorting Algorithms
    result.sort((a, b) => {
      const priceA = a.discountPrice || a.price;
      const priceB = b.discountPrice || b.price;

      switch (sortBy) {
        case 'price-low':
          return priceA - priceB;
        case 'price-high':
          return priceB - priceA;
        case 'rating':
          return b.rating - a.rating;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'best-seller':
          return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
        case 'newest':
          return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        case 'featured':
        default:
          return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      }
    });

    return result;
  }, [
    products,
    searchQuery,
    selectedCategory,
    selectedRoast,
    selectedOrigin,
    selectedWeight,
    selectedRating,
    maxPrice,
    selectedAvailability,
    sortBy
  ]);

  return (
    <div id="shop-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fade-in">
      
      {/* Page Header */}
      <div className="border-b border-coffee-gold/15 pb-6 mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-coffee-dark">Brew Haven Catalog</h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1.5">
          Filter and discover our curated roasts, freshly certified microlots, and high-clarity brewing apparatus.
        </p>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ========================================================
            SIDEBAR FILTERS (DESKTOP)
            ======================================================== */}
        <aside className="hidden lg:block lg:col-span-3 bg-white rounded-2xl border border-coffee-gold/15 p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h2 className="text-sm font-bold text-coffee-dark uppercase tracking-wider flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-coffee-gold" /> Filter By
            </h2>
            <button
              onClick={handleResetFilters}
              className="text-[11px] font-semibold text-coffee-gold hover:text-coffee-medium flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" /> Clear All
            </button>
          </div>

          {/* Search Box */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Search Keywords</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Name, origin, notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-coffee-cream/40 border border-gray-200 focus:border-coffee-gold rounded-xl py-2 pl-3 pr-10 text-xs focus:outline-none"
              />
              <Search className="w-4 h-4 text-gray-400 absolute right-3 top-2.5" />
            </div>
          </div>

          {/* Categories Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Coffee Categories</label>
            <div className="space-y-1.5">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                  selectedCategory === 'all' ? 'bg-coffee-cream text-coffee-gold font-bold' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span>All Categories</span>
                {selectedCategory === 'all' && <Check className="w-3 h-3" />}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                    selectedCategory === cat.id ? 'bg-coffee-cream text-coffee-gold font-bold' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  {selectedCategory === cat.id && <Check className="w-3 h-3 text-coffee-gold" />}
                </button>
              ))}
            </div>
          </div>

          {/* Roast Profile */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Roast Level</label>
            <select
              value={selectedRoast}
              onChange={(e) => setSelectedRoast(e.target.value)}
              className="w-full bg-coffee-cream/40 border border-gray-200 focus:border-coffee-gold rounded-xl p-2.5 text-xs focus:outline-none text-coffee-charcoal"
            >
              <option value="all">All Roast Levels</option>
              <option value="Light">Light Roast (Floral / High Acidity)</option>
              <option value="Medium">Medium Roast (Balanced / Sweet)</option>
              <option value="Medium-Dark">Medium-Dark Roast (Rich / Caramel)</option>
              <option value="Dark">Dark Roast (Intense / Chocolatey)</option>
            </select>
          </div>

          {/* Price Range */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Max Price</label>
              <span className="text-xs font-mono font-bold text-coffee-gold">${maxPrice.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="5"
              max="60"
              step="1"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-coffee-gold h-1 bg-gray-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-mono">
              <span>$5.00</span>
              <span>$60.00</span>
            </div>
          </div>

          {/* Origin Country */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Origin Country</label>
            <select
              value={selectedOrigin}
              onChange={(e) => setSelectedOrigin(e.target.value)}
              className="w-full bg-coffee-cream/40 border border-gray-200 focus:border-coffee-gold rounded-xl p-2.5 text-xs focus:outline-none text-coffee-charcoal"
            >
              <option value="all">All Origins</option>
              {origins.map((org, idx) => (
                <option key={idx} value={org}>{org}</option>
              ))}
            </select>
          </div>

          {/* Weight */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Weight / Unit</label>
            <select
              value={selectedWeight}
              onChange={(e) => setSelectedWeight(e.target.value)}
              className="w-full bg-coffee-cream/40 border border-gray-200 focus:border-coffee-gold rounded-xl p-2.5 text-xs focus:outline-none text-coffee-charcoal"
            >
              <option value="all">All Weights</option>
              {weights.map((wt, idx) => (
                <option key={idx} value={wt}>{wt}</option>
              ))}
            </select>
          </div>

          {/* Stock Availability */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Availability</label>
            <select
              value={selectedAvailability}
              onChange={(e) => setSelectedAvailability(e.target.value)}
              className="w-full bg-coffee-cream/40 border border-gray-200 focus:border-coffee-gold rounded-xl p-2.5 text-xs focus:outline-none text-coffee-charcoal"
            >
              <option value="all">All Inventory</option>
              <option value="In Stock">In Stock Only</option>
              <option value="Low Stock">Limited / Low Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>

          {/* Minimum Rating */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Minimum Rating</label>
            <div className="flex gap-1.5 justify-between">
              {[0, 4, 4.5, 4.8].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setSelectedRating(rate)}
                  className={`flex-1 py-1.5 px-1 rounded-lg text-[10px] font-bold border transition-colors flex items-center justify-center gap-0.5 cursor-pointer ${
                    selectedRating === rate
                      ? 'bg-coffee-gold text-white border-coffee-gold shadow-sm'
                      : 'bg-white text-gray-600 border-gray-100 hover:border-gray-300'
                  }`}
                >
                  {rate === 0 ? 'All' : `${rate}`} <Star className="w-2.5 h-2.5 fill-current" />
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* ========================================================
            CATALOG DISPLAY GRID (RIGHT)
            ======================================================== */}
        <section className="col-span-1 lg:col-span-9 space-y-6">
          
          {/* Controls Bar: Sorting, Results count & Mobile filter toggles */}
          <div className="bg-white border border-coffee-gold/10 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="text-xs text-gray-500 font-medium">
              Showing <span className="font-bold text-coffee-dark font-mono">{filteredAndSortedProducts.length}</span> premium offerings
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
                className="lg:hidden px-4 py-2 bg-coffee-cream hover:bg-coffee-gold/10 text-coffee-medium hover:text-coffee-gold text-xs font-semibold rounded-xl border border-coffee-gold/10 flex items-center gap-2 cursor-pointer w-full justify-center"
              >
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>

              {/* Sorting Select */}
              <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
                <label className="text-xs text-gray-400 font-medium whitespace-nowrap hidden sm:inline">Sort By:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-coffee-cream/30 border border-gray-100 focus:border-coffee-gold rounded-xl py-2 px-3 text-xs focus:outline-none text-coffee-charcoal cursor-pointer w-full sm:w-auto"
                >
                  <option value="featured">Featured / Curated</option>
                  <option value="best-seller">Best Selling Favorites</option>
                  <option value="newest">Fresh New Arrivals</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Star Ratings</option>
                  <option value="name-asc">Alphabetical: A to Z</option>
                  <option value="name-desc">Alphabetical: Z to A</option>
                </select>
              </div>
            </div>
          </div>

          {/* Mobile Filter Overlay drawer */}
          {isMobileFiltersOpen && (
            <div className="lg:hidden bg-white rounded-2xl border border-coffee-gold/20 p-5 space-y-5 shadow-lg animate-slide-up">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="font-serif text-sm font-bold text-coffee-dark">Adjust Filters</span>
                <button onClick={handleResetFilters} className="text-[10px] font-bold text-coffee-gold flex items-center gap-1"><RefreshCw className="w-2.5 h-2.5" /> Reset</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Mobile Search */}
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-400">Keyword Search</label>
                  <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-gray-50 border p-2 text-xs rounded-xl" placeholder="Search..." />
                </div>
                {/* Mobile Category */}
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-400">Category</label>
                  <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="w-full bg-gray-50 border p-2 text-xs rounded-xl">
                    <option value="all">All Categories</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                {/* Mobile Roast */}
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-400">Roast Profile</label>
                  <select value={selectedRoast} onChange={(e) => setSelectedRoast(e.target.value)} className="w-full bg-gray-50 border p-2 text-xs rounded-xl">
                    <option value="all">All Roasts</option>
                    <option value="Light">Light Roast</option>
                    <option value="Medium">Medium Roast</option>
                    <option value="Medium-Dark">Medium-Dark</option>
                    <option value="Dark">Dark Roast</option>
                  </select>
                </div>
                {/* Mobile Origin */}
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-400">Origin</label>
                  <select value={selectedOrigin} onChange={(e) => setSelectedOrigin(e.target.value)} className="w-full bg-gray-50 border p-2 text-xs rounded-xl">
                    <option value="all">All Origins</option>
                    {origins.map((o, i) => <option key={i} value={o}>{o}</option>)}
                  </select>
                </div>
              </div>
              <button onClick={() => setIsMobileFiltersOpen(false)} className="w-full py-2 bg-coffee-dark text-white rounded-xl text-xs font-bold uppercase">Apply Filters</button>
            </div>
          )}

          {/* Product Cards Grid */}
          {filteredAndSortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSortedProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={wishlistedIds.includes(prod.id)}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          ) : (
            /* Empty State Screen */
            <div className="bg-white border border-coffee-gold/15 rounded-3xl p-12 text-center max-w-md mx-auto space-y-4 shadow-sm mt-10">
              <div className="w-16 h-16 bg-coffee-cream rounded-full flex items-center justify-center text-coffee-gold mx-auto shadow-inner">
                <Search className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold text-coffee-dark">No Beans Found</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                We couldn't find any products matching your specific filters or keywords. Try expanding your criteria or resetting filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-3 bg-coffee-gold hover:bg-coffee-dark text-coffee-dark hover:text-white transition-all font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-md"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
