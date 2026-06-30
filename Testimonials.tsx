import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, MapPin } from 'lucide-react';
import { testimonialsData, translations } from '../data';

interface TestimonialsProps {
  lang: 'en' | 'hi';
}

export default function Testimonials({ lang }: TestimonialsProps) {
  const t = translations[lang];

  return (
    <section id="testimonials" className="py-20 bg-white relative overflow-hidden">
      {/* Abstract circles for backgrounds */}
      <div className="absolute top-1/2 left-5 w-64 h-64 bg-slate-100 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-5 right-5 w-72 h-72 bg-brand-teal/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-teal bg-brand-teal/10 px-3.5 py-1.5 rounded-full">
            {lang === 'en' ? 'Rider Feedbacks' : 'सवारों के अनुभव'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-800 tracking-tight" id="testimonials-heading">
            {t.testTitle}
          </h2>
          <p className="text-slate-500 text-sm sm:text-base">
            {t.testSubtitle}
          </p>
          <div className="h-1 w-20 bg-brand-teal mx-auto rounded-full mt-4" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="testimonials-grid">
          {testimonialsData.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-slate-50 border border-slate-100 rounded-2xl p-6 md:p-8 flex flex-col justify-between relative shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group text-left"
              id={`review-card-${test.id}`}
            >
              {/* Quote Mark */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-200 group-hover:text-brand-teal/10 transition-colors" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-5" id={`review-stars-${test.id}`}>
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Localized Comment */}
                <p className="text-sm md:text-base text-slate-600 leading-relaxed italic mb-6">
                  "{test.comment[lang]}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-200/50 mt-4">
                <img
                  src={test.avatar}
                  alt={`${test.name} Tripzy Reviewer`}
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-teal/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-slate-800 font-display text-sm md:text-base leading-snug">
                    {test.name}
                  </h4>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-brand-teal" />
                    <span>{test.location[lang]}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Reviews Badge Mock */}
        <div className="mt-12 flex justify-center items-center gap-2" id="testimonials-badge-row">
          <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">{lang === 'en' ? 'Excellent' : 'उत्कृष्ट'}</span>
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <span className="text-xs font-bold text-slate-800 font-mono">4.9 / 5.0</span>
            <span className="text-xs text-slate-400">({lang === 'en' ? 'based on 420+ Ranchi reviews' : '420+ रांची समीक्षाओं पर आधारित'})</span>
          </div>
        </div>

      </div>
    </section>
  );
}
