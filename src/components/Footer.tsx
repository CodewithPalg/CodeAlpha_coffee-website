/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Coffee, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Heart, Send } from 'lucide-react';

interface FooterProps {
  setPage: (page: string) => void;
  onSubscribe: (email: string) => Promise<{ success: boolean; message: string }>;
}

export default function Footer({ setPage, onSubscribe }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error' | ''; text: string }>({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const res = await onSubscribe(email);
      if (res.success) {
        setStatus({ type: 'success', text: res.message });
        setEmail('');
      } else {
        setStatus({ type: 'error', text: res.message });
      }
    } catch {
      setStatus({ type: 'error', text: 'An unexpected error occurred. Please try again.' });
    } finally {
      setLoading(false);
      setTimeout(() => setStatus({ type: '', text: '' }), 5000);
    }
  };

  const instagramPosts = [
    'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=200',
    'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=200',
    'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=200',
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=200',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=200',
    'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=200'
  ];

  return (
    <footer id="app-footer" className="bg-coffee-dark text-stone-200 mt-20 border-t-4 border-coffee-gold">
      
      {/* Upper Footer: Newsletter Banner */}
      <div className="border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-md">
            <h3 className="font-serif text-2xl font-bold text-white tracking-tight">Join the Brew Society</h3>
            <p className="text-sm text-stone-400 mt-1">Receive weekly brewing tips, origin stories, exclusive bean releases, and 15% off your next purchase.</p>
          </div>
          <form onSubmit={handleSubmit} className="w-full md:max-w-md">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-700 focus:border-coffee-gold rounded-xl py-3 pl-4 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-coffee-gold text-white"
                  required
                />
                <Mail className="w-4 h-4 text-stone-500 absolute right-3.5 top-4" />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-coffee-gold hover:bg-coffee-accent transition-all text-coffee-dark font-bold text-sm px-8 py-3 rounded-full flex items-center gap-2 cursor-pointer shadow-lg shadow-coffee-dark/25 active:scale-95 disabled:opacity-50"
              >
                {loading ? 'Subscribing...' : 'Subscribe'}
                <Send className="w-4 h-4" />
              </button>
            </div>
            {status.text && (
              <p className={`text-xs mt-2 font-medium ${status.type === 'success' ? 'text-emerald-400' : 'text-rose-400'}`}>
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand Column */}
        <div>
          <div className="flex items-center gap-2.5 mb-5 cursor-pointer" onClick={() => setPage('home')}>
            <div className="w-10 h-10 bg-coffee-gold rounded-full flex items-center justify-center text-coffee-dark shadow-lg">
              <Coffee className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold text-white tracking-tight">BREW HAVEN</span>
              <span className="block text-[9px] uppercase font-mono tracking-widest text-coffee-gold -mt-1">Specialty Coffee</span>
            </div>
          </div>
          <p className="text-sm text-stone-400 leading-relaxed mb-6">
            We scour the globe to source microlots of the finest single-origin specialty coffees. Every bean is roasted in small batches to preserve its natural origin flavors, from clean washed florals to syrupy naturals.
          </p>
          <div className="flex items-center gap-3">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-stone-900 hover:bg-coffee-gold hover:text-coffee-dark rounded-xl text-stone-400 transition-colors" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-stone-900 hover:bg-coffee-gold hover:text-coffee-dark rounded-xl text-stone-400 transition-colors" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-stone-900 hover:bg-coffee-gold hover:text-coffee-dark rounded-xl text-stone-400 transition-colors" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-base font-bold text-white uppercase tracking-wider mb-5">Explore Shop</h4>
          <ul className="space-y-3 text-sm text-stone-400">
            <li><span onClick={() => setPage('shop')} className="hover:text-coffee-gold transition-colors cursor-pointer">Shop Coffee Beans</span></li>
            <li><span onClick={() => setPage('blog')} className="hover:text-coffee-gold transition-colors cursor-pointer">Brewing Science & Blogs</span></li>
            <li><span onClick={() => setPage('about')} className="hover:text-coffee-gold transition-colors cursor-pointer">Our Roastery Story</span></li>
            <li><span onClick={() => setPage('contact')} className="hover:text-coffee-gold transition-colors cursor-pointer">Customer Support</span></li>
            <li><span onClick={() => setPage('faq')} className="hover:text-coffee-gold transition-colors cursor-pointer">Frequently Asked Questions</span></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-serif text-base font-bold text-white uppercase tracking-wider mb-5">Coffee HQ</h4>
          <ul className="space-y-4 text-sm text-stone-400">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-coffee-gold shrink-0 mt-0.5" />
              <span>100 Espresso Way, Pearl District, Portland, OR 97201, USA</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-coffee-gold shrink-0" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-coffee-gold shrink-0" />
              <span>support@brewhaven.com</span>
            </li>
          </ul>
        </div>

        {/* Instagram Grid */}
        <div>
          <h4 className="font-serif text-base font-bold text-white uppercase tracking-wider mb-5">#BrewHavenLife</h4>
          <p className="text-xs text-stone-400 mb-4">Share your morning cup with us on Instagram and get featured.</p>
          <div className="grid grid-cols-3 gap-2">
            {instagramPosts.map((url, i) => (
              <a
                key={i}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group rounded-lg overflow-hidden border border-stone-800"
              >
                <img
                  src={url}
                  alt={`Instagram photo ${i + 1}`}
                  className="w-full h-16 object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-coffee-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Instagram className="w-4 h-4" />
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Legal Copyright */}
      <div className="bg-stone-950 text-stone-500 py-6 text-center text-xs border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Brew Haven. Crafted for True Coffee Lovers. All Rights Reserved.</p>
          <div className="flex gap-4">
            <span onClick={() => setPage('privacy')} className="hover:text-stone-300 transition-colors cursor-pointer">Privacy Policy</span>
            <span onClick={() => setPage('terms')} className="hover:text-stone-300 transition-colors cursor-pointer">Terms & Conditions</span>
          </div>
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-3 h-3 text-rose-500 fill-current" /> in Portland
          </p>
        </div>
      </div>

    </footer>
  );
}
