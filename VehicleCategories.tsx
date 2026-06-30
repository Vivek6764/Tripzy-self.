import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Fuel, ShieldCheck, Users, Briefcase, Settings, Star } from 'lucide-react';
import { carsData, translations } from '../data';
import { VehicleCategory } from '../types';

interface VehicleCategoriesProps {
  lang: 'en' | 'hi';
  onBookNowClick: (carId: string) => void;
}

export default function VehicleCategories({ lang, onBookNowClick }: VehicleCategoriesProps) {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<VehicleCategory | 'All'>('All');

  const categories: (VehicleCategory | 'All')[] = ['All', 'Hatchback', 'Sedan', 'SUV', 'Luxury Cars'];

  const filteredCars = activeTab === 'All'
    ? carsData
    : carsData.filter(car => car.category === activeTab);

  return (
    <section id="cars" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-teal bg-brand-teal/10 px-3.5 py-1.5 rounded-full">
            {lang === 'en' ? 'Our Fleet' : 'हमारा बेड़ा'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-800 tracking-tight" id="fleet-heading">
            {t.catTitle}
          </h2>
          <p className="text-slate-500 text-sm sm:text-base">
            {t.catSubtitle}
          </p>
          <div className="h-1 w-20 bg-brand-teal mx-auto rounded-full mt-4" />
        </div>

        {/* Categories Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12" id="fleet-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer ${
                activeTab === cat
                  ? 'bg-brand-teal text-white shadow-md shadow-brand-teal/20 scale-105'
                  : 'bg-slate-50 border border-slate-100 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
              id={`tab-${cat.toLowerCase().replace(' ', '-')}`}
            >
              {cat === 'All' ? t.filtersAll : (lang === 'hi' && cat === 'Luxury Cars' ? 'लक्जरी कारें' : cat)}
            </button>
          ))}
        </div>

        {/* Vehicles Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          id="fleet-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredCars.map((car) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={car.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-brand-teal/20 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all flex flex-col group h-full"
                id={`car-card-${car.id}`}
              >
                {/* Image & Category Badge */}
                <div className="relative overflow-hidden aspect-video bg-slate-100">
                  <img
                    src={car.image}
                    alt={`${car.name} Rental Ranchi`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                    {lang === 'hi' && car.category === 'Luxury Cars' ? 'लक्जरी' : car.category}
                  </div>
                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-slate-800 px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>{car.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Vehicle Title */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-lg font-display text-slate-800 leading-tight">
                        {car.name}
                      </h3>
                      <div className="flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-md whitespace-nowrap">
                        <ShieldCheck className="w-3 h-3" />
                        <span>{lang === 'en' ? 'Verified' : 'सत्यापित'}</span>
                      </div>
                    </div>

                    {/* Features Badges */}
                    <div className="grid grid-cols-2 gap-3 py-4 my-2 border-y border-slate-100 text-xs text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <Settings className="w-4 h-4 text-slate-400" />
                        <span>{car.transmission[lang]}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Fuel className="w-4 h-4 text-slate-400" />
                        <span>{car.fuel[lang]}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-slate-400" />
                        <span>{car.seats} {lang === 'en' ? 'Seats' : 'सीटें'}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Briefcase className="w-4 h-4 text-slate-400" />
                        <span>{car.bags} {lang === 'en' ? 'Bags' : 'बैग'}</span>
                      </div>
                    </div>

                    {/* Features list bullet previews */}
                    <ul className="space-y-1 mb-5" id={`car-features-${car.id}`}>
                      {car.features[lang].slice(0, 2).map((feat, i) => (
                        <li key={i} className="text-[11px] text-slate-500 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-teal/60" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing and Action */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {lang === 'en' ? 'Rent Price' : 'किराया मूल्य'}
                      </p>
                      <p className="text-xl font-black font-mono text-slate-800">
                        ₹{car.pricePerDay}
                        <span className="text-xs font-semibold text-slate-500 lowercase">
                          {t.perDay}
                        </span>
                      </p>
                    </div>

                    <button
                      onClick={() => onBookNowClick(car.id)}
                      className="bg-brand-teal hover:bg-brand-teal-hover text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-sm hover:shadow transition-colors cursor-pointer"
                      id={`car-book-btn-${car.id}`}
                    >
                      {t.bookVehicle}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
