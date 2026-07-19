/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, Star, Shield, Truck, Zap, Coffee, FileText, ChevronRight } from 'lucide-react';
import { Category, Product, Blog } from '../types';

interface HomeViewProps {
  categories: Category[];
  products: Product[];
  blogs: Blog[];
  setPage: (page: string, extra?: any) => void;
  onAddToCart: (product: Product, quantity: number, weight: string) => void;
  onToggleWishlist: (productId: string) => void;
  wishlistedIds: string[];
}

export default function HomeView({
  categories,
  products,
  blogs,
  setPage,
  onAddToCart,
  onToggleWishlist,
  wishlistedIds
}: HomeViewProps) {
  // Filter products
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter(p => p.isNewArrival).slice(0, 4);

  const whyChooseUs = [
    {
      icon: <Coffee className="w-6 h-6 text-coffee-gold" />,
      title: 'Small Batch Roasted',
      description: 'We roast weekly in small, controlled batches to optimize the individual sugars and profiles of each micro-lot.'
    },
    {
      icon: <Shield className="w-6 h-6 text-coffee-gold" />,
      title: 'Ethical Direct Trade',
      description: 'We bypass bulk markets to buy directly from family farms, ensuring they are paid up to 50% above fair trade standards.'
    },
    {
      icon: <Truck className="w-6 h-6 text-coffee-gold" />,
      title: 'Roasted-To-Ship Delivery',
      description: 'Your beans are packaged immediately in triple-ply bags with one-way degassing valves to arrive at peak aroma.'
    },
    {
      icon: <Zap className="w-6 h-6 text-coffee-gold" />,
      title: 'Freshness Certified',
      description: 'Every bag features the exact date of harvest, processing method, altitude, and roaster signature.'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Jenkins',
      role: 'Home Barista Champion',
      comment: 'Brew Haven is in a league of its own. The Andean Gold Geisha is a sensory explosion. I can finally brew clean, floral cups at home that rival my favorite third-wave cafes.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150'
    },
    {
      name: 'Michael Chen',
      role: 'Boutique Coffee Shop Owner',
      comment: 'Our customers are obsessed with the Midnight Crema Blend. The depth of flavor, perfect dark-chocolate crema density, and small-batch consistency make it an absolute workhorse espresso.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150'
    },
    {
      name: 'Amanda Brooks',
      role: 'Acid Reflux Sufferer',
      comment: 'I thought my coffee-drinking days were over until I tried their Nitro Cold Brew bottle. Extremely smooth, sweet chocolate notes, and zero stomach issues. Lifesaver!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150'
    }
  ];

  return (
    <div id="home-view" className="space-y-20 animate-fade-in">
      
      {/* 1. HERO BANNER */}
      <section id="hero" className="relative bg-coffee-dark text-white min-h-[500px] lg:h-[620px] flex flex-col lg:flex-row overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-8 shadow-2xl shadow-coffee-dark/10">
        {/* Ambient Coffee Beans background for Mobile & Tablet */}
        <div 
          className="absolute inset-0 bg-cover bg-center lg:hidden opacity-10 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506372030226-4b72c77d4822?q=80&w=1000')" }}
        />
        {/* Left Side Content - Creamy Backdrop */}
        <div className="flex-1 flex flex-col justify-center px-6 sm:px-16 py-16 lg:py-0 z-10 bg-coffee-cream lg:bg-gradient-to-r lg:from-coffee-cream lg:via-coffee-cream lg:to-transparent lg:max-w-2xl">
          <span className="text-coffee-gold font-bold tracking-[0.2em] text-xs uppercase mb-4">
            ESTABLISHED 2024 • ROASTED DAILY
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-coffee-dark leading-[1.1] mb-6">
            Freshly Roasted <br />
            <span className="text-coffee-medium">Coffee Delivered</span> <br />
            to Your Door
          </h1>
          <p className="text-coffee-medium text-sm sm:text-base leading-relaxed mb-8 max-w-md">
            Experience specialty-grade whole beans and artisan grinds harvested from the world's most pristine high-altitude regions. Weekly small-batch roasts for maximum flavor clarity.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setPage('shop')}
              className="px-8 py-4 bg-coffee-dark text-white rounded-full font-bold text-sm shadow-xl shadow-coffee-dark/20 hover:-translate-y-0.5 hover:bg-coffee-medium active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              Shop Collection
              <ArrowRight className="w-4 h-4 text-coffee-gold" />
            </button>
            <button
              onClick={() => setPage('about')}
              className="px-8 py-4 border-2 border-coffee-dark text-coffee-dark rounded-full font-bold text-sm hover:bg-coffee-dark hover:text-white active:scale-95 transition-all duration-300 cursor-pointer"
            >
              Explore Beans
            </button>
          </div>
        </div>

        {/* Right Side Image Panel - Coffee Beans texture & product showcase */}
        <div className="relative w-full lg:absolute lg:right-0 lg:top-0 lg:bottom-0 lg:w-[55%] min-h-[380px] lg:h-full flex bg-coffee-dark items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 opacity-40 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1200')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-coffee-dark via-transparent to-transparent"></div>
          
          <div className="relative w-full h-full flex items-center justify-center p-6 lg:p-0">
            {/* Ambient blur effects */}
            <div className="w-96 h-[500px] bg-coffee-gold rounded-full opacity-10 absolute blur-3xl"></div>
            
            <div className="relative bg-white p-6 rounded-2xl shadow-2xl rotate-3 flex flex-col gap-4 max-w-sm transition-transform duration-500 hover:rotate-0 hover:scale-105">
              <div className="w-64 h-80 bg-[#FAF7F2] rounded-lg overflow-hidden flex items-center justify-center relative group">
                <img
                  src="https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=1000"
                  alt="Midnight Crema Espresso Blend"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-coffee-dark/10"></div>
                <span className="absolute top-3 left-3 bg-coffee-dark/95 backdrop-blur-sm text-coffee-gold px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-md">
                  Craft Blend
                </span>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-coffee-dark font-bold text-xl italic font-serif">Midnight Crema</p>
                  <p className="text-coffee-medium text-xs">Ethiopia & Brazil · Espresso Roast</p>
                </div>
                <p className="text-coffee-gold font-bold text-lg">$18.50</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="font-mono text-xs uppercase tracking-wider text-coffee-gold font-bold">Aromatic Collections</span>
          <h2 className="font-serif text-3xl font-bold text-coffee-dark mt-1">Browse Our Coffee Categories</h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">Whether you prefer intense espresso shots, light tea-like filter drips, or ready-to-drink concentrates, we have you covered.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.slice(0, 8).map((cat) => (
            <div
              key={cat.id}
              onClick={() => setPage('shop', { category: cat.id })}
              className="group relative bg-white rounded-2xl overflow-hidden border border-coffee-gold/10 hover:border-coffee-gold/40 hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-[4/3] w-full bg-gray-100 overflow-hidden relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/80 via-coffee-dark/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-serif text-sm sm:text-base font-bold text-white group-hover:text-coffee-gold transition-colors flex items-center gap-1.5">
                  {cat.name}
                  <ChevronRight className="w-4 h-4 text-coffee-gold group-hover:translate-x-1 transition-transform" />
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS (BENTO/GRIDS) */}
      <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-coffee-gold font-bold">Limited Lots</span>
            <h2 className="font-serif text-3xl font-bold text-coffee-dark mt-1">Featured Fresh Offerings</h2>
          </div>
          <button
            onClick={() => setPage('shop')}
            className="text-sm font-semibold text-coffee-gold hover:text-coffee-dark transition-colors flex items-center gap-1 cursor-pointer"
          >
            See All Products <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((prod) => {
            const isOutOfStock = prod.stockStatus === 'Out of Stock';
            return (
              <div
                key={prod.id}
                className="group bg-white rounded-2xl overflow-hidden border border-coffee-gold/10 hover:border-coffee-gold/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
              >
                <div className="relative aspect-square w-full bg-gray-50 overflow-hidden cursor-pointer" onClick={() => setPage('product-detail', { slug: prod.slug })}>
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {prod.discountPrice && (
                    <span className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase shadow-sm">
                      Special Offer
                    </span>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase mb-1">Origin: {prod.origin}</span>
                  <h3 onClick={() => setPage('product-detail', { slug: prod.slug })} className="font-serif text-base font-bold text-coffee-dark hover:text-coffee-gold cursor-pointer transition-colors line-clamp-1 mb-1">{prod.name}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 mb-4 flex-1">{prod.shortDescription}</p>
                  
                  <div className="flex items-center justify-between border-t border-gray-50 pt-3">
                    <span className="text-base font-bold text-coffee-dark">
                      ${prod.discountPrice ? prod.discountPrice.toFixed(2) : prod.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => !isOutOfStock && onAddToCart(prod, 1, prod.weight)}
                      disabled={isOutOfStock}
                      className={`px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        isOutOfStock ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-coffee-gold hover:bg-coffee-accent text-coffee-dark shadow-sm'
                      }`}
                    >
                      {isOutOfStock ? 'Sold Out' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. WHY CHOOSE BREW HAVEN */}
      <section id="why-choose-us" className="bg-white py-16 border-y border-coffee-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-wider text-coffee-gold font-bold">Uncompromising Quality</span>
            <h2 className="font-serif text-3xl font-bold text-coffee-dark mt-1">The Brew Haven Difference</h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2">We treat roasting as a fine culinary art, matching precision temperatures with pristine bean selection.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center p-4">
                <div className="p-4 bg-coffee-cream rounded-full mb-4 shadow-inner">
                  {item.icon}
                </div>
                <h3 className="font-serif text-lg font-bold text-coffee-dark mb-2">{item.title}</h3>
                <p className="text-xs leading-relaxed text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BEST SELLERS */}
      <section id="best-sellers" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-coffee-gold font-bold">Customer Favorites</span>
            <h2 className="font-serif text-3xl font-bold text-coffee-dark mt-1">Most Loved Blends</h2>
          </div>
          <button
            onClick={() => setPage('shop')}
            className="text-sm font-semibold text-coffee-gold hover:text-coffee-dark transition-colors flex items-center gap-1 cursor-pointer"
          >
            Explore Full Shop <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((prod) => {
            const isOutOfStock = prod.stockStatus === 'Out of Stock';
            return (
              <div
                key={prod.id}
                className="group bg-white rounded-2xl overflow-hidden border border-coffee-gold/10 hover:border-coffee-gold/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
              >
                <div className="relative aspect-square w-full bg-gray-50 overflow-hidden cursor-pointer" onClick={() => setPage('product-detail', { slug: prod.slug })}>
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 right-3 bg-white/90 text-amber-700 text-[10px] font-bold px-2 py-1 rounded flex items-center gap-0.5 shadow-sm">
                    <Star className="w-3 h-3 fill-current" /> {prod.rating.toFixed(1)}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase mb-1">Origin: {prod.origin}</span>
                  <h3 onClick={() => setPage('product-detail', { slug: prod.slug })} className="font-serif text-base font-bold text-coffee-dark hover:text-coffee-gold cursor-pointer transition-colors line-clamp-1 mb-1">{prod.name}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 mb-4 flex-1">{prod.shortDescription}</p>
                  
                  <div className="flex items-center justify-between border-t border-gray-50 pt-3">
                    <span className="text-base font-bold text-coffee-dark">
                      ${prod.discountPrice ? prod.discountPrice.toFixed(2) : prod.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => !isOutOfStock && onAddToCart(prod, 1, prod.weight)}
                      disabled={isOutOfStock}
                      className={`px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        isOutOfStock ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-coffee-gold hover:bg-coffee-accent text-coffee-dark shadow-sm'
                      }`}
                    >
                      {isOutOfStock ? 'Sold Out' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. COFFEE BREWING SCIENCE / GUIDE */}
      <section id="brewing-guide" className="bg-coffee-cream py-16 border-t border-b border-coffee-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Copy */}
            <div className="lg:col-span-5 space-y-6">
              <span className="font-mono text-xs uppercase tracking-wider text-coffee-gold font-bold">Interactive Learning</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-coffee-dark leading-tight">Master the Alchemy of Specialty Brewing</h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Coffee is over 98% water. The magic lies in matching extraction times, grinding uniform particles, and dialing in exact water ratios. Read our master roasters guides to level up your cup.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-coffee-dark rounded text-coffee-gold mt-1">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-coffee-dark">V60 Pour-Over Secrets</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Perfecting circular spirals, pre-infusion bloom, and temperature management.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-coffee-dark rounded text-coffee-gold mt-1">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-coffee-dark">French Press Without Grit</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Learn the Hoffman-style steep-and-rest method to get full-bodied clarity.</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setPage('blog')}
                className="bg-coffee-dark hover:bg-coffee-medium text-white transition-all font-bold text-sm px-6 py-3.5 rounded-xl flex items-center gap-2 cursor-pointer shadow-md active:scale-95"
              >
                Read Brewing Blogs
                <ArrowRight className="w-4 h-4 text-coffee-gold" />
              </button>
            </div>

            {/* Blogs list */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {blogs.slice(0, 2).map((post) => (
                <div
                  key={post.id}
                  onClick={() => setPage('blog', { slug: post.slug })}
                  className="bg-white rounded-2xl overflow-hidden border border-coffee-gold/10 hover:border-coffee-gold/30 hover:shadow-lg transition-all cursor-pointer flex flex-col h-full"
                >
                  <div className="aspect-[16/10] w-full bg-gray-100 overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-coffee-gold font-bold">
                        {post.tags[0]}
                      </span>
                      <h3 className="font-serif text-base font-bold text-coffee-dark mt-1 line-clamp-2 hover:text-coffee-gold transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                        {post.summary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-400 mt-4 border-t border-gray-50 pt-3">
                      <span>By {post.author.split(' ')[0]}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 7. CUSTOMER TESTIMONIALS */}
      <section id="testimonials" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="font-mono text-xs uppercase tracking-wider text-coffee-gold font-bold">Sipped and Loved</span>
          <h2 className="font-serif text-3xl font-bold text-coffee-dark mt-1">What the Coffee Community Says</h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">Hear from coffee roasters, enthusiasts, and home brewers who joined our coffee society.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl border border-coffee-gold/10 p-6 shadow-sm flex flex-col justify-between relative">
              <div>
                <div className="flex gap-1 text-coffee-gold mb-4">
                  {Array.from({ length: t.rating }).map((_, rIdx) => (
                    <Star key={rIdx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed italic">
                  "{t.comment}"
                </p>
              </div>
              
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-gray-50">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="text-xs font-bold text-coffee-dark">{t.name}</h4>
                  <p className="text-[10px] text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
