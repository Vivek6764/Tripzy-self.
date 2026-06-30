import React from 'react';
import { motion } from 'motion/react';
import { Tag, Shield, Headphones, CalendarCheck } from 'lucide-react';
import { translations } from '../data';

interface FeaturesProps {
  lang: 'en' | 'hi';
}

export default function Features({ lang }: FeaturesProps) {
  const t = translations[lang];

  const featuresList = [
    {
      id: 'feat-1',
      icon: <Tag className="w-8 h-8 text-brand-teal" />,
      title: t.feature1Title,
      desc: t.feature1Desc,
    },
    {
      id: 'feat-2',
      icon: <Shield className="w-8 h-8 text-brand-teal" />,
      title: t.feature2Title,
      desc: t.feature2Desc,
    },
    {
      id: 'feat-3',
      icon: <Headphones className="w-8 h-8 text-brand-teal" />,
      title: t.feature3Title,
      desc: t.feature3Desc,
    },
    {
      id: 'feat-4',
      icon: <CalendarCheck className="w-8 h-8 text-brand-teal" />,
      title: t.feature4Title,
      desc: t.feature4Desc,
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: 'easeOut'
      }
    })
  };

  return (
    <section id="features" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Structural background circles */}
      <div className="absolute -left-32 top-10 w-96 h-96 rounded-full bg-brand-teal/5 filter blur-3xl pointer-events-none" />
      <div className="absolute -right-32 bottom-10 w-96 h-96 rounded-full bg-brand-teal/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-xs font-bold uppercase tracking-widest text-brand-teal bg-brand-teal/10 px-3.5 py-1.5 rounded-full"
          >
            {lang === 'en' ? 'Our Value Pillars' : 'हमारे मूल्य स्तंभ'}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold font-display text-slate-800 tracking-tight"
            id="features-heading"
          >
            {t.featuresHeading}
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            className="h-1 bg-brand-teal mx-auto rounded-full mt-4"
          />
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="features-grid">
          {featuresList.map((item, index) => (
            <motion.div
              key={item.id}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: '0 20px 25px -5px rgba(0, 167, 181, 0.1), 0 10px 10px -5px rgba(0, 167, 181, 0.04)' }}
              className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-brand-teal/30 transition-all text-left flex flex-col justify-between"
            >
              <div>
                {/* Icon Wrapper */}
                <div className="w-14 h-14 bg-brand-teal/10 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-brand-teal/5">
                  {item.icon}
                </div>

                {/* Card Title */}
                <h3 className="text-xl font-bold text-slate-800 font-display mb-3">
                  {item.title}
                </h3>

                {/* Card Description */}
                <p className="text-sm text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Bottom decorative bar */}
              <div className="w-8 h-1 bg-slate-100 group-hover:bg-brand-teal rounded-full mt-6 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
