import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Car, Shield, Sparkles, Navigation, ChevronRight } from 'lucide-react';
import { translations, carsData } from '../data';
import { VehicleCategory } from '../types';

interface HeroProps {
  lang: 'en' | 'hi';
  onBookNowClick: (prefilledCategory?: VehicleCategory) => void;
  onExploreClick: () => void;
}

export default function Hero({ lang, onBookNowClick, onExploreClick }: HeroProps) {
  const t = translations[lang];
  const [selectedCat, setSelectedCat] = useState<VehicleCategory | 'All'>('All');
  const [pickupDate, setPickupDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1); // tomorrow
    return d.toISOString().split('T')[0];
  });
  const [dropoffDate, setDropoffDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3); // 3 days from now
    return d.toISOString().split('T')[0];
  });
  const [deliveryMode, setDeliveryMode] = useState<'pickup' | 'doorstep'>('pickup');

  // Find lowest price in selected category for quick estimation
  const filteredCars = selectedCat === 'All' 
    ? carsData 
    : carsData.filter(c => c.category === selectedCat);
  const lowestPrice = filteredCars.length > 0 
    ? Math.min(...filteredCars.map(c => c.pricePerDay)) 
    : 1200;

  // Calculate days
  const d1 = new Date(pickupDate);
  const d2 = new Date(dropoffDate);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  const calculatedDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
  const deliveryExtra = deliveryMode === 'doorstep' ? 300 : 0;
  const estimatedTotal = (lowestPrice * calculatedDays) + deliveryExtra;

  const handleQuickBook = (e: React.FormEvent) => {
    e.preventDefault();
    onBookNowClick(selectedCat === 'All' ? undefined : selectedCat);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 flex items-center bg-slate-950 overflow-hidden"
    >
      {/* Background Serpentine Road Image with Teal Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&q=80&w=1920"
          alt="Patratu Valley Ranchi Winding Road Backdrop"
          className="w-full h-full object-cover object-center opacity-40 scale-105 filter blur-[1px] animate-[pulse_10s_infinite_alternate]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-900/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-teal/15 border border-brand-teal/30 text-brand-teal text-xs font-semibold uppercase tracking-wider"
              id="hero-badge"
            >
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>Ranchi's Premier Self-Drive Portal</span>
            </motion.div>

            {/* Hindi Headline */}
            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display leading-tight text-white tracking-tight"
              id="hero-hindi-headline"
            >
              "असाधारण का अनुभव करें। <br />
              <span className="text-brand-teal drop-shadow-[0_2px_10px_rgba(0,167,181,0.3)]">
                साधारण से बचें।
              </span>
              "
            </motion.h1>

            {/* Subheading & Tagline */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-2"
              id="hero-subtitles"
            >
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-200">
                {t.heroSubheading}
              </h2>
              <p className="text-lg text-slate-400 font-medium italic border-l-4 border-brand-teal pl-3">
                {t.heroTagline}
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-4"
              id="hero-ctas"
            >
              <button
                onClick={() => onBookNowClick()}
                className="bg-brand-teal hover:bg-brand-teal-hover text-white px-8 py-4 rounded-xl font-bold text-base shadow-[0_4px_20px_rgba(0,167,181,0.4)] hover:shadow-[0_6px_25px_rgba(0,167,181,0.6)] transition-all transform hover:-translate-y-1 cursor-pointer"
              >
                {t.btnBookNow}
              </button>
              <button
                onClick={onExploreClick}
                className="bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 px-8 py-4 rounded-xl font-bold text-base transition-all transform hover:-translate-y-1 cursor-pointer"
              >
                {t.btnExplore}
              </button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800"
              id="hero-stats"
            >
              <div>
                <span className="block text-2xl font-bold text-white font-display">100%</span>
                <span className="text-xs text-slate-400">{lang === 'en' ? 'Verified Fleets' : 'सत्यापित कारें'}</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white font-display">5,000+</span>
                <span className="text-xs text-slate-400">{lang === 'en' ? 'Happy Trips' : 'सफल यात्राएं'}</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white font-display">₹0</span>
                <span className="text-xs text-slate-400">{lang === 'en' ? 'Hidden Charges' : 'कोई गुप्त शुल्क नहीं'}</span>
              </div>
            </motion.div>
          </div>

          {/* Pricing Calculator & Image Panel */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* SUV Foreground Image Container with subtle floating animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 100 }}
              className="relative hidden md:block"
              id="hero-car-image-container"
            >
              <img
                src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800"
                alt="Premium SUV Red Offroader"
                className="w-full h-56 object-cover rounded-2xl shadow-[0_15px_35px_rgba(0,10,20,0.5)] border border-slate-800"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-4 -right-4 bg-brand-dark/95 border border-slate-800 p-3 rounded-xl flex items-center gap-2">
                <Shield className="w-5 h-5 text-brand-teal" />
                <div className="text-left">
                  <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Ranchi Cover</p>
                  <p className="text-xs text-white font-bold">{lang === 'en' ? 'Full Insurance' : 'पूर्ण सुरक्षा बीमा'}</p>
                </div>
              </div>
            </motion.div>

            {/* Quick Pricing Calculator Form Widget */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-2xl text-left border border-slate-100"
              id="hero-calculator"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-brand-teal/10 rounded-lg text-brand-teal">
                  <Calendar className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold font-display text-slate-800">
                  {t.quickSearchTitle}
                </h3>
              </div>

              <form onSubmit={handleQuickBook} className="space-y-4">
                {/* Category Selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    {t.labelCategory}
                  </label>
                  <select
                    value={selectedCat}
                    onChange={(e) => setSelectedCat(e.target.value as VehicleCategory | 'All')}
                    className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-2.5 px-3 text-slate-800 font-medium transition-colors cursor-pointer text-sm"
                  >
                    <option value="All">{t.allCategories}</option>
                    <option value="Hatchback">Hatchback (Swift, i20, etc)</option>
                    <option value="Sedan">Sedan (Honda City, Verna, etc)</option>
                    <option value="SUV">SUV (Thar, Creta, etc)</option>
                    <option value="Luxury Cars">Luxury (Fortuner, BMW, etc)</option>
                  </select>
                </div>

                {/* Dates Selector Group */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                      {lang === 'en' ? 'From' : 'से'}
                    </label>
                    <input
                      type="date"
                      value={pickupDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => {
                        setPickupDate(e.target.value);
                        if (new Date(e.target.value) >= new Date(dropoffDate)) {
                          const nextD = new Date(e.target.value);
                          nextD.setDate(nextD.getDate() + 2);
                          setDropoffDate(nextD.toISOString().split('T')[0]);
                        }
                      }}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-2.5 px-3 text-slate-800 font-medium text-xs cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                      {lang === 'en' ? 'To' : 'तक'}
                    </label>
                    <input
                      type="date"
                      value={dropoffDate}
                      min={pickupDate}
                      onChange={(e) => setDropoffDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-2.5 px-3 text-slate-800 font-medium text-xs cursor-pointer"
                    />
                  </div>
                </div>

                {/* Delivery Option */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    {t.labelDelivery}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryMode('pickup')}
                      className={`py-2 px-3 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                        deliveryMode === 'pickup'
                          ? 'border-brand-teal bg-brand-teal/5 text-brand-teal'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {lang === 'en' ? 'Self Pickup' : 'स्व-पिकअप'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMode('doorstep')}
                      className={`py-2 px-3 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                        deliveryMode === 'doorstep'
                          ? 'border-brand-teal bg-brand-teal/5 text-brand-teal'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {lang === 'en' ? 'Home Delivery' : 'घर पर डिलीवरी'}
                    </button>
                  </div>
                </div>

                {/* Real-time estimate banner */}
                <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl flex items-center justify-between mt-2">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      {lang === 'en' ? 'Duration / Rate' : 'अवधि / दर'}
                    </span>
                    <span className="text-xs font-bold text-slate-700">
                      {calculatedDays} {calculatedDays === 1 ? (lang === 'en' ? 'Day' : 'दिन') : (lang === 'en' ? 'Days' : 'दिन')} @ ₹{lowestPrice}/d
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      {lang === 'en' ? 'Estimated Cost' : 'अनुमानित लागत'}
                    </span>
                    <span className="text-lg font-black text-slate-800 font-mono">
                      ₹{estimatedTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-brand-teal hover:bg-brand-teal-hover text-white py-3 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-1 cursor-pointer"
                  id="hero-calculator-btn"
                >
                  <span>{t.btnFindCar}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
