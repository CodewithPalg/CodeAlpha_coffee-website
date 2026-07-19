/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, ChevronUp, Clock, User, ArrowLeft, Coffee } from 'lucide-react';
import { Blog } from '../types';

// ========================================================
// ABOUT US VIEW
// ========================================================
export function AboutView() {
  const values = [
    { title: 'Traceability', desc: 'We source exclusively from single estates and cooperatives, detailing exactly who farmed the lot.' },
    { title: 'Roast Perfection', desc: 'No computer-automated preset roasting. Every roast is meticulously watched and checked by eye, smell, and crack.' },
    { title: 'Ethical Direct Trade', desc: 'We skip bulk distributors, delivering up to 100% of price premiums straight back to family farms.' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 animate-fade-in space-y-12">
      <div className="text-center space-y-2">
        <span className="font-mono text-xs uppercase tracking-wider text-coffee-gold font-bold">Our Roastery Story</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-coffee-dark">The Alchemy of Small Batches</h1>
        <p className="text-sm text-gray-500 max-w-lg mx-auto">Brew Haven was founded by three home roasters with one humble mission: to share the pure, unadulterated flavors of high-altitude microlots.</p>
      </div>

      <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden relative shadow-md">
        <img
          src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200"
          alt="Coffee roasting process"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-coffee-dark/20" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 leading-relaxed text-sm text-gray-600">
        <div className="space-y-4">
          <h3 className="font-serif text-lg font-bold text-coffee-dark">The Search for the Perfect Cherry</h3>
          <p>
            Our green buyer travels quarterly across Central America, East Africa, and Sumatra, scaling mountain paths to meet farmers face-to-face. We seek out organic, shade-grown microclimates where coffee cherries mature slowly, packing complex sugars.
          </p>
          <p>
            Specialty coffee is not just a grading score—it is a commitment to the ecosystem. By purchasing shade-grown, bird-friendly crops, we support natural biodiversity and help prevent clear-cut farming.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="font-serif text-lg font-bold text-coffee-dark">The Craftsman's Crack</h3>
          <p>
            Once inside our Portland roastery, we roast on vintage drum roasters in batches of no more than 15 kilograms. We listen intently for the "first crack"—the acoustic signature that the bean is caramelizing.
          </p>
          <p>
            We target lighter roast profiles to preserve organic fruit acids and jasmine scents, and darker roasts for heavy crema molasses depth. There is no compromise in our craft.
          </p>
        </div>
      </div>

      <div className="border-t border-coffee-gold/15 pt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {values.map((v, i) => (
          <div key={i} className="bg-white rounded-xl border p-5 shadow-sm text-center space-y-2">
            <h4 className="font-serif text-base font-bold text-coffee-dark">{v.title}</h4>
            <p className="text-xs text-gray-500 leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ========================================================
// CONTACT US VIEW
// ========================================================
interface ContactViewProps {
  onSubmitContact: (data: { name: string; email: string; subject: string; message: string }) => Promise<{ success: boolean; message: string }>;
}

export function ContactView({ onSubmitContact }: ContactViewProps) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });

    try {
      const res = await onSubmitContact(formData);
      if (res.success) {
        setStatus({ type: 'success', text: res.message });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({ type: 'error', text: res.message });
      }
    } catch {
      setStatus({ type: 'error', text: 'Error submitting contact request.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 animate-fade-in space-y-12">
      <div className="text-center space-y-2">
        <span className="font-mono text-xs uppercase tracking-wider text-coffee-gold font-bold font-bold">Get In Touch</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-coffee-dark">Connect With Coffee Specialists</h1>
        <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">Have inquiries about wholesale beans, coffee grind recommendations, or order deliveries? Reach out to us!</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info */}
        <div className="lg:col-span-5 bg-white border border-coffee-gold/10 p-6 rounded-2xl space-y-6 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-coffee-dark border-b pb-2">Support HQ Coordinates</h3>
          <p className="text-xs text-gray-500 leading-relaxed">Our specialists are active Monday through Friday, 8 AM to 5 PM PST, diagnosing extractions and dispatching couriers.</p>
          
          <ul className="space-y-4 text-xs text-gray-600 font-medium">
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

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white border border-coffee-gold/15 p-6 sm:p-8 rounded-2xl shadow-md">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-gray-500">Your Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-gray-50 border p-3 text-xs rounded-xl focus:outline-none"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-gray-500">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-gray-50 border p-3 text-xs rounded-xl focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-gray-500">Subject</label>
              <input
                type="text"
                placeholder="e.g. Grinder sizing question"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-gray-50 border p-3 text-xs rounded-xl focus:outline-none"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-gray-500">Message details</label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Detail your extraction issues, wholesale desires, or order questions..."
                className="w-full bg-gray-50 border p-3 text-xs rounded-xl focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-coffee-dark hover:bg-coffee-gold hover:text-coffee-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-95 disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send Message'}
              <Send className="w-3.5 h-3.5" />
            </button>

            {status.text && (
              <p className={`text-xs text-center font-bold mt-2 ${status.type === 'success' ? 'text-emerald-600' : 'text-rose-500'}`}>
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

// ========================================================
// FAQS VIEW (ACCORDION)
// ========================================================
export function FaqView() {
  const faqs = [
    { q: 'How often do you roast, and when are packages shipped?', a: 'We roast every Monday and Wednesday in small, controlled batches. Orders placed before midnight on those days are roasted and packaged the next day, and dispatched the day after. This ensures absolute fresh-roast quality.' },
    { q: 'Can I choose my coffee grind size?', a: 'Yes! While whole-beans preserve flavor freshness longest, we offer custom grinding profiles during selection. Choose Whole Bean, Espresso (ultra-fine), Drip / Pour-over (medium), or French Press (coarse).' },
    { q: 'What is your free shipping policy?', a: 'We offer complimentary express roastery courier shipping on all cart subtotal orders exceeding $40.00 within North America. For orders below $40.00, we assess a flat $5.00 flat delivery rate.' },
    { q: 'Where do you source your single-origins?', a: 'We buy single-origins and microlots directly from smallholder family farms and farming cooperatives. We currently roast single-origin lots from Yirgacheffe in Ethiopia, Antigua in Guatemala, Andean slopes in Colombia, and Gayo mountains in Sumatra.' },
    { q: 'What is your return policy?', a: 'Coffee is a perishable beverage, so we cannot accept returns on opened coffee bean bags. However, if you are unsatisfied with your extraction or brew, contact our specialists! We will gladly help troubleshoot or send a replacement roast. We accept returns on all unopened brewing equipment within 30 days.' }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12 animate-fade-in space-y-10">
      <div className="text-center space-y-2">
        <span className="font-mono text-xs uppercase tracking-wider text-coffee-gold font-bold">Frequently Asked Queries</span>
        <h1 className="font-serif text-3xl font-bold text-coffee-dark">Dialing In Common Questions</h1>
        <p className="text-xs sm:text-sm text-gray-500">Quick answers regarding roasting batch schedules, grind selections, and courier deliveries.</p>
      </div>

      <div className="space-y-3.5">
        {faqs.map((f, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={i} className="bg-white border border-coffee-gold/10 rounded-2xl overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif font-bold text-sm sm:text-base text-coffee-dark hover:bg-gray-50 transition-colors"
              >
                <span>{f.q}</span>
                {isOpen ? <ChevronUp className="w-4 h-4 text-coffee-gold" /> : <ChevronDown className="w-4 h-4 text-coffee-gold" />}
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pt-1 border-t border-gray-50 text-xs sm:text-sm text-gray-500 leading-relaxed animate-fade-in">
                  {f.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ========================================================
// BLOGS DETAIL & LIST VIEW
// ========================================================
interface BlogViewProps {
  blogs: Blog[];
  activeSlug?: string;
  setPage: (page: string, extra?: any) => void;
}

export function BlogView({ blogs, activeSlug, setPage }: BlogViewProps) {
  const activeBlog = blogs.find(b => b.slug === activeSlug);

  if (activeBlog) {
    // SINGLE BLOG DISPLAY
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in space-y-8">
        <button
          onClick={() => setPage('blog')}
          className="text-xs font-semibold text-coffee-gold hover:text-coffee-medium flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to all articles
        </button>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 font-medium">
            <span className="bg-coffee-gold/10 text-coffee-gold font-bold px-2.5 py-0.5 rounded border border-coffee-gold/20 font-mono uppercase text-[10px]">
              {activeBlog.tags[0]}
            </span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {activeBlog.readTime}</span>
            <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {activeBlog.author}</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-coffee-dark leading-tight">{activeBlog.title}</h1>
        </div>

        <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden shadow">
          <img src={activeBlog.image} alt={activeBlog.title} className="w-full h-full object-cover" />
        </div>

        {/* Render Simple Markdown-like text */}
        <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-4 max-w-none pt-4 border-t">
          {activeBlog.content.split('\n\n').map((para, i) => {
            if (para.startsWith('###')) {
              return <h3 key={i} className="font-serif text-lg font-bold text-coffee-dark pt-3">{para.replace('###', '').trim()}</h3>;
            }
            if (para.startsWith('* **')) {
              return (
                <div key={i} className="pl-4 border-l-2 border-coffee-gold italic text-gray-500 py-1">
                  {para.replace('* **', '').replace('**', '').trim()}
                </div>
              );
            }
            return <p key={i}>{para}</p>;
          })}
        </div>
      </div>
    );
  }

  // ALL BLOG ARTICLES LIST
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fade-in space-y-12">
      <div className="text-center space-y-2 max-w-xl mx-auto border-b border-coffee-gold/15 pb-6">
        <span className="font-mono text-xs uppercase tracking-wider text-coffee-gold font-bold">Coffee Chemistry</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-coffee-dark">Brewing Science & News</h1>
        <p className="text-xs sm:text-sm text-gray-500">Weekly posts explaining extraction theory, water chemistry, roasting physics, and farmer cooperatives stories.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((post) => (
          <article
            key={post.id}
            onClick={() => setPage('blog', { slug: post.slug })}
            className="group bg-white rounded-2xl overflow-hidden border border-coffee-gold/10 hover:border-coffee-gold/30 hover:shadow-xl transition-all cursor-pointer flex flex-col h-full"
          >
            <div className="aspect-[16/10] w-full bg-gray-100 overflow-hidden relative">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-wider font-bold text-coffee-gold">
                  <span>{post.tags[0]}</span>
                  <span className="text-gray-400 font-medium font-sans">{post.readTime}</span>
                </div>
                <h3 className="font-serif text-base font-bold text-coffee-dark line-clamp-2 group-hover:text-coffee-gold transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">
                  {post.summary}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-50 text-[10px] text-gray-400 font-semibold">
                <span className="text-coffee-medium">By {post.author.split(' ')[0]}</span>
                <span>•</span>
                <span>{new Date(post.createdAt).toLocaleDateString([], {month:'short', day:'numeric'})}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

// ========================================================
// PRIVACY POLICY & TERMS VIEW
// ========================================================
export function PrivacyView() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12 animate-fade-in space-y-6 text-xs sm:text-sm text-gray-600 leading-relaxed">
      <h1 className="font-serif text-3xl font-bold text-coffee-dark border-b pb-2">Privacy Policy</h1>
      <p className="font-semibold">Last Updated: July 19, 2026</p>
      <p>At Brew Haven, we value your privacy. We collect your name, phone number, physical shipping address, and email to deliver specialty roastery products and invoices securely. Your passwords are fully hashed. We never sell, distribute, or broker your personal information to third-party advertizers.</p>
      <h3 className="font-serif text-base font-bold text-coffee-dark pt-2">1. Data Collected</h3>
      <p>When creating accounts or ordering beans, we register your contact information, shipping address, and secure account credentials. This is stored in container environments with strict authorization access limits.</p>
      <h3 className="font-serif text-base font-bold text-coffee-dark pt-2">2. Cookies</h3>
      <p>We use local cookies or browser storage keys (like localStorage) to preserve your shopping basket, active promotional coupons, and authentication session tokens so you don't have to re-enter coordinates continuously.</p>
    </div>
  );
}

export function TermsView() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12 animate-fade-in space-y-6 text-xs sm:text-sm text-gray-600 leading-relaxed">
      <h1 className="font-serif text-3xl font-bold text-coffee-dark border-b pb-2">Terms & Conditions</h1>
      <p className="font-semibold">Last Updated: July 19, 2026</p>
      <p>By browsing, accessing, or placing orders on Brew Haven Coffee Store, you agree to comply with standard e-commerce agreements and terms of usage.</p>
      <h3 className="font-serif text-base font-bold text-coffee-dark pt-2">1. Product Quality</h3>
      <p>We roast single-origin beans weekly. Because coffee is agricultural, slight variations in color, density, or sizing are normal and certify small-batch artisanal roasting authenticity.</p>
      <h3 className="font-serif text-base font-bold text-coffee-dark pt-2">2. Secure Order Sourcing</h3>
      <p>We reserve the right to cancel orders or adjust stock balances if microlot supplies are depleted. If stock errors cancel your order, you are fully and instantly refunded.</p>
    </div>
  );
}

// ========================================================
// 404 NOT FOUND VIEW
// ========================================================
interface NotFoundViewProps {
  setPage: (page: string) => void;
}

export function NotFoundView({ setPage }: NotFoundViewProps) {
  return (
    <div className="max-w-md mx-auto text-center px-4 py-16 sm:py-24 animate-fade-in space-y-6">
      <div className="w-20 h-20 bg-coffee-cream border border-coffee-gold/20 rounded-full flex items-center justify-center text-coffee-gold mx-auto shadow-inner">
        <Coffee className="w-10 h-10 animate-bounce" />
      </div>
      <div className="space-y-2">
        <h1 className="font-serif text-5xl font-bold text-coffee-dark font-mono">404</h1>
        <h2 className="font-serif text-xl font-bold text-coffee-dark">Oops! This Cup is Empty</h2>
        <p className="text-xs text-gray-500 leading-relaxed">
          The page you are trying to visit does not exist or has been cold-brewed and relocated elsewhere. Let's redirect you back to fresh grounds!
        </p>
      </div>
      <button
        onClick={() => setPage('home')}
        className="px-6 py-3.5 bg-coffee-dark hover:bg-coffee-gold hover:text-coffee-dark text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-md transition-colors"
      >
        Back to Home Grounds
      </button>
    </div>
  );
}
