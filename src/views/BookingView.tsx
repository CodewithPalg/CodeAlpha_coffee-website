import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  Users, 
  MessageSquare, 
  Coffee, 
  Award, 
  Sparkles, 
  CheckCircle, 
  AlertCircle, 
  Database, 
  Copy, 
  Check, 
  ArrowRight,
  Shield,
  MapPin,
  FileText
} from 'lucide-react';
import { User } from '../types';

interface BookingViewProps {
  currentUser: User | null;
  setPage: (page: string, extra?: any) => void;
  showToast: (text: string, type?: 'success' | 'error' | 'info') => void;
}

interface Appointment {
  id: string;
  user_id: string;
  name: string;
  email: string;
  phone?: string;
  date: string;
  time: string;
  service_type: string;
  guests: number;
  special_requests?: string;
  status: string;
  created_at?: string;
}

export default function BookingView({ currentUser, setPage, showToast }: BookingViewProps) {
  // Form States
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:30 AM');
  const [serviceType, setServiceType] = useState('Coffee Tasting Experience');
  const [guests, setGuests] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');

  // Status & List States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [dbSource, setDbSource] = useState<'supabase' | 'local' | null>(null);
  const [dbWarning, setDbWarning] = useState<string | null>(null);
  const [sqlSetup, setSqlSetup] = useState<string | null>(null);
  const [isSqlCopied, setIsSqlCopied] = useState(false);
  const [searchEmail, setSearchEmail] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // Experience options details
  const experiences = [
    {
      name: 'Coffee Tasting Experience',
      price: '$25.00 / guest',
      duration: '45 mins',
      description: 'Profile 3 rare single-origin microlots side-by-side with our Master Roaster. Learn to identify flavor notes, acidity, and body.',
      icon: Coffee,
      color: 'border-coffee-gold bg-coffee-cream/40'
    },
    {
      name: 'Barista & Latte Art Masterclass',
      price: '$45.00 / guest',
      duration: '90 mins',
      description: 'Get hands-on behind our professional La Marzocco espresso bar. Master espresso extraction and pour perfect milk rosettes.',
      icon: Award,
      color: 'border-coffee-light bg-white/60'
    },
    {
      name: 'Bespoke Pour-Over Tutorial',
      price: '$30.00 / guest',
      duration: '60 mins',
      description: 'Unlock the secrets of filter coffee. Master your pour-over technique using V60, Chemex, and Kalita Wave apparatus.',
      icon: Sparkles,
      color: 'border-coffee-gold bg-white/60'
    },
    {
      name: 'Table & Espresso Bar Reservation',
      price: 'Free booking',
      duration: 'Up to 2 hours',
      description: 'Reserve a cozy booth or a spot at the live brew bar. Enjoy high-speed fiber internet and perfect coffee service.',
      icon: MapPin,
      color: 'border-coffee-dark bg-white/60'
    }
  ];

  // Load user's bookings
  const loadBookings = async (emailQuery?: string) => {
    try {
      const emailParam = emailQuery || email || currentUser?.email || '';
      let url = '/api/appointments';
      if (emailParam) {
        url += `?email=${encodeURIComponent(emailParam)}`;
      }
      
      const token = localStorage.getItem('brewhaven_token');
      const res = await fetch(url, {
        headers: {
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });
      
      if (res.ok) {
        const data = await res.json();
        setAppointments(data.appointments || []);
        setDbSource(data.source);
        if (data.warning) {
          setDbWarning(data.warning);
          setSqlSetup(data.sql_setup);
        } else {
          setDbWarning(null);
          setSqlSetup(null);
        }
      }
    } catch (e) {
      console.error('Error fetching bookings', e);
    }
  };

  useEffect(() => {
    loadBookings();
  }, [currentUser]);

  // Handle new appointment submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !date || !time) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('brewhaven_token');
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          date,
          time,
          serviceType,
          guests,
          specialRequests
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          showToast(data.message || 'Appointment booked successfully!', 'success');
          // Reset form fields
          setDate('');
          setSpecialRequests('');
          // Refresh list
          loadBookings();
        } else {
          showToast('Failed to save booking.', 'error');
        }
      } else {
        const data = await res.json();
        showToast(data.error || 'Server rejected booking request.', 'error');
      }
    } catch (error) {
      showToast('Network error while saving appointment.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySql = () => {
    if (sqlSetup) {
      navigator.clipboard.writeText(sqlSetup);
      setIsSqlCopied(true);
      showToast('SQL schema copied to clipboard!', 'success');
      setTimeout(() => setIsSqlCopied(false), 3000);
    }
  };

  const handleSearchBookings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchEmail.trim()) return;
    setIsSearching(true);
    await loadBookings(searchEmail);
    setIsSearching(false);
    showToast(`Loaded appointments for ${searchEmail}`, 'info');
  };

  return (
    <div id="booking-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      
      {/* Visual Hero Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-[11px] font-mono font-bold tracking-[0.25em] uppercase text-coffee-gold bg-coffee-dark/5 px-3.5 py-1.5 rounded-full inline-block mb-4">
          ROASTERY & BAR EXPERIENCES
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold font-serif text-coffee-dark mb-4 tracking-tight leading-tight">
          Reserve Your Roastery Tasting
        </h1>
        <p className="text-coffee-medium text-base sm:text-lg max-w-2xl mx-auto">
          Immerse yourself in our sensory laboratory. Learn barista secrets, sample our latest micro-lot roasts, or secure a cozy table at the brew bar.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Booking Form & Options (8 cols on lg) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Experience Select Visual Grid */}
          <div className="bg-white p-6 rounded-2xl border border-coffee-dark/5 shadow-xl shadow-coffee-dark/5">
            <h2 className="text-xl font-bold font-serif text-coffee-dark mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-coffee-gold" />
              Step 1: Choose Your Experience
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {experiences.map((exp) => {
                const ExpIcon = exp.icon;
                const isSelected = serviceType === exp.name;
                return (
                  <div
                    key={exp.name}
                    onClick={() => setServiceType(exp.name)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex flex-col gap-2 relative ${
                      isSelected 
                        ? 'border-2 border-coffee-gold bg-coffee-cream/80 ring-2 ring-coffee-gold/10 scale-[1.02]' 
                        : 'border-coffee-dark/10 hover:border-coffee-gold hover:bg-coffee-cream/20'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="w-8 h-8 rounded-lg bg-coffee-dark text-coffee-gold flex items-center justify-center">
                        <ExpIcon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-bold text-coffee-gold tracking-wide uppercase">
                        {exp.price}
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-sm text-coffee-dark mt-1">
                      {exp.name}
                    </h3>
                    <p className="text-[11px] text-coffee-medium leading-relaxed flex-grow">
                      {exp.description}
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-coffee-light font-mono pt-1.5 border-t border-coffee-dark/5 mt-1">
                      <span>Duration: {exp.duration}</span>
                      {isSelected && (
                        <span className="text-coffee-gold font-bold flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" /> Selected
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Core Booking Form */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-coffee-dark/5 shadow-xl shadow-coffee-dark/5">
            <h2 className="text-xl font-bold font-serif text-coffee-dark mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-coffee-gold" />
              Step 2: Enter Details & Timing
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-coffee-medium mb-1.5">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full bg-coffee-cream/30 border border-coffee-dark/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-coffee-gold focus:ring-1 focus:ring-coffee-gold text-coffee-charcoal"
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-coffee-medium mb-1.5">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-coffee-cream/30 border border-coffee-dark/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-coffee-gold focus:ring-1 focus:ring-coffee-gold text-coffee-charcoal"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-coffee-medium mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-coffee-cream/30 border border-coffee-dark/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-coffee-gold focus:ring-1 focus:ring-coffee-gold text-coffee-charcoal"
                  />
                </div>

                {/* Guests Count */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-coffee-medium mb-1.5">
                    Number of Guests <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-coffee-cream/30 border border-coffee-dark/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-coffee-gold focus:ring-1 focus:ring-coffee-gold text-coffee-charcoal appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                    <Users className="w-4 h-4 text-coffee-medium absolute right-4 top-3.5 pointer-events-none" />
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-coffee-medium mb-1.5">
                    Select Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-coffee-cream/30 border border-coffee-dark/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-coffee-gold focus:ring-1 focus:ring-coffee-gold text-coffee-charcoal"
                  />
                </div>

                {/* Time Slot */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-coffee-medium mb-1.5">
                    Select Time Slot <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-coffee-cream/30 border border-coffee-dark/15 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-coffee-gold focus:ring-1 focus:ring-coffee-gold text-coffee-charcoal appearance-none"
                    >
                      {['10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM', '5:30 PM'].map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <Clock className="w-4 h-4 text-coffee-medium absolute right-4 top-3.5 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-coffee-medium mb-1.5 flex justify-between">
                  <span>Special Requests or Dietary Requirements</span>
                  <span className="text-[10px] text-gray-400 font-mono normal-case">Optional</span>
                </label>
                <textarea
                  rows={3}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="e.g. Soy milk preference, wheelchair access, celebration notes, etc."
                  className="w-full bg-coffee-cream/30 border border-coffee-dark/15 rounded-xl p-4 text-sm focus:outline-none focus:border-coffee-gold focus:ring-1 focus:ring-coffee-gold text-coffee-charcoal resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-coffee-dark hover:bg-coffee-medium text-white py-3.5 rounded-xl font-bold text-sm tracking-widest uppercase transition-all duration-300 shadow-lg shadow-coffee-dark/25 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                    Securing Reservation...
                  </>
                ) : (
                  <>
                    Confirm Reservation for {serviceType}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

        {/* RIGHT COLUMN: Database Connection Details & Current Bookings (5 cols on lg) */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Supabase Connection Status Card */}
          <div className="bg-white p-6 rounded-2xl border border-coffee-dark/5 shadow-xl shadow-coffee-dark/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full -mr-8 -mt-8"></div>
            
            <h2 className="text-lg font-bold font-serif text-coffee-dark mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-coffee-gold" />
              Database Sync Status
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3.5 bg-coffee-cream/50 rounded-xl border border-coffee-dark/5">
                <div className="flex items-center gap-2.5">
                  <div className={`w-3 h-3 rounded-full ${dbSource === 'supabase' ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50' : 'bg-amber-500 shadow-lg shadow-amber-500/50'}`}></div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-coffee-charcoal">
                    {dbSource === 'supabase' ? 'Supabase Connected' : 'Local Fallback Active'}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold text-coffee-medium bg-white px-2.5 py-1 rounded-full border border-coffee-dark/5">
                  ID: muyjfeepfu...
                </span>
              </div>

              {dbSource === 'supabase' ? (
                <p className="text-xs text-gray-500 leading-relaxed">
                  Excellent! Your application is fully integrated with your Supabase account. All booking details are being inserted and loaded securely and in real-time.
                </p>
              ) : (
                <div className="space-y-3.5">
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-100 flex gap-2.5">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-800 leading-relaxed">
                      Your connection keys are configured! However, the <code className="bg-white/80 px-1 py-0.5 rounded text-amber-900 font-bold font-mono">appointments</code> table hasn't been created in your Supabase SQL Editor yet.
                    </p>
                  </div>
                  
                  {sqlSetup && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-coffee-medium uppercase tracking-wider flex items-center gap-1">
                          <FileText className="w-3 h-3" /> Execute in Supabase:
                        </span>
                        <button
                          onClick={handleCopySql}
                          className="text-[10px] font-bold text-coffee-gold hover:text-coffee-dark flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          {isSqlCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                          {isSqlCopied ? 'Copied!' : 'Copy SQL Schema'}
                        </button>
                      </div>
                      <pre className="bg-coffee-charcoal text-gray-200 text-[10px] font-mono p-3 rounded-xl overflow-x-auto max-h-48 border border-coffee-dark select-all whitespace-pre leading-normal">
                        {sqlSetup}
                      </pre>
                      <p className="text-[10px] text-gray-400 italic">
                        Tip: Open your Supabase SQL Editor, click "New Query", paste this schema, and click "Run"! Once executed, your bookings will instantly sync to the cloud.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* User's Appointments List */}
          <div className="bg-white p-6 rounded-2xl border border-coffee-dark/5 shadow-xl shadow-coffee-dark/5">
            <h2 className="text-lg font-bold font-serif text-coffee-dark mb-4">
              Your Booked Appointments
            </h2>

            {/* Email Search Box (if guest or wanting to search) */}
            <form onSubmit={handleSearchBookings} className="flex gap-2 mb-5">
              <input
                type="email"
                required
                value={searchEmail}
                onChange={(e) => setSearchEmail(e.target.value)}
                placeholder="Search bookings by email..."
                className="flex-1 bg-coffee-cream/30 border border-coffee-dark/15 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-coffee-gold focus:ring-1 focus:ring-coffee-gold text-coffee-charcoal"
              />
              <button
                type="submit"
                disabled={isSearching}
                className="bg-coffee-dark hover:bg-coffee-medium text-white px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-colors shrink-0 cursor-pointer"
              >
                Find
              </button>
            </form>

            <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
              {appointments.length === 0 ? (
                <div className="text-center py-8 bg-coffee-cream/25 rounded-xl border border-dashed border-coffee-dark/10">
                  <Users className="w-8 h-8 text-coffee-light/40 mx-auto mb-2" />
                  <p className="text-xs font-semibold text-coffee-medium">No bookings found</p>
                  <p className="text-[10px] text-gray-400 max-w-[200px] mx-auto mt-1">
                    Book an experience or search your email above to see reservation passes.
                  </p>
                </div>
              ) : (
                appointments.map((app) => {
                  return (
                    <div 
                      key={app.id} 
                      className="p-4 rounded-xl border border-coffee-dark/10 bg-coffee-cream/10 hover:shadow-md transition-shadow relative overflow-hidden"
                    >
                      <div className="absolute right-0 top-0 bg-coffee-dark/5 px-3 py-1 rounded-bl-xl text-[10px] font-bold font-mono text-coffee-medium">
                        {app.status || 'Confirmed'}
                      </div>
                      
                      <div className="flex gap-3 items-start">
                        <div className="w-8 h-8 rounded-full bg-coffee-dark/5 text-coffee-medium flex items-center justify-center shrink-0">
                          <Coffee className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-serif font-bold text-xs text-coffee-charcoal truncate">
                            {app.service_type || app.serviceType}
                          </h4>
                          <p className="text-[10px] text-gray-500 mt-0.5 font-medium truncate">
                            For: {app.name} ({app.guests} {app.guests === 1 ? 'guest' : 'guests'})
                          </p>
                          
                          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2.5 text-[10px] text-coffee-light font-mono font-medium">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" /> {app.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" /> {app.time}
                            </span>
                          </div>

                          {app.special_requests && (
                            <div className="mt-2.5 p-2 bg-white rounded-lg border border-coffee-dark/5 text-[9px] text-coffee-medium italic leading-normal">
                              "{app.special_requests}"
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Secure Guarantee Card */}
          <div className="bg-coffee-dark text-coffee-cream p-5 rounded-2xl flex items-start gap-3 shadow-lg shadow-coffee-dark/10">
            <Shield className="w-5 h-5 text-coffee-gold shrink-0 mt-0.5" />
            <div>
              <h4 className="font-serif font-bold text-sm text-coffee-gold">
                Sensory Laboratory Promise
              </h4>
              <p className="text-[11px] text-gray-300 leading-relaxed mt-1">
                We roast microlots in small quantities. If you need to modify or cancel your masterclass booking, please notify us at least 24 hours prior to your scheduled time slot.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
