import React from 'react';
import { motion } from 'motion/react';
import { Compass, Smile, Camera, Key, CheckCircle2, Truck } from 'lucide-react';
import { translations } from '../data';

interface WhyChooseUsProps {
  lang: 'en' | 'hi';
}

export default function WhyChooseUs({ lang }: WhyChooseUsProps) {
  const t = translations[lang];

  const benefits = [
    {
      id: 'why-freedom',
      icon: <Compass className="w-6 h-6 text-brand-teal" />,
      title: t.whyFreedomTitle,
      desc: t.whyFreedomDesc,
    },
    {
      id: 'why-comfort',
      icon: <Smile className="w-6 h-6 text-brand-teal" />,
      title: t.whyComfortTitle,
      desc: t.whyComfortDesc,
    },
    {
      id: 'why-memories',
      icon: <Camera className="w-6 h-6 text-brand-teal" />,
      title: t.whyMemoriesTitle,
      desc: t.whyMemoriesDesc,
    },
    {
      id: 'why-selfdrive',
      icon: <Key className="w-6 h-6 text-brand-teal" />,
      title: t.whySelfDriveTitle,
      desc: t.whySelfDriveDesc,
    },
    {
      id: 'why-verified',
      icon: <CheckCircle2 className="w-6 h-6 text-brand-teal" />,
      title: t.whyVerifiedTitle,
      desc: t.whyVerifiedDesc,
    },
    {
      id: 'why-delivery',
      icon: <Truck className="w-6 h-6 text-brand-teal" />,
      title: t.whyDeliveryTitle,
      desc: t.whyDeliveryDesc,
    },
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Visual glowing effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-teal/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-brand-teal/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-teal bg-brand-teal/15 border border-brand-teal/30 px-3.5 py-1.5 rounded-full">
            {lang === 'en' ? 'Why Tripzy' : 'हम क्यों'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-white">
            {t.whyTitle}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t.whySubtitle}
          </p>
          <div className="h-1 w-20 bg-brand-teal mx-auto rounded-full mt-4" />
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="why-us-grid">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              whileHover={{ y: -5, borderColor: 'rgba(0,167,181,0.5)', backgroundColor: 'rgba(30,41,59,0.5)' }}
              className="p-6 rounded-2xl bg-slate-800/50 border border-slate-800/80 transition-all text-left flex gap-5 group"
              id={`benefit-card-${benefit.id}`}
            >
              {/* Icon container */}
              <div className="flex-shrink-0 w-12 h-12 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center shadow-md group-hover:bg-brand-teal/10 group-hover:border-brand-teal/30 transition-colors">
                {benefit.icon}
              </div>

              {/* Text content */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold font-display text-white group-hover:text-brand-teal transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                  {benefit.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Drive highlight banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gradient-to-r from-brand-teal/20 via-slate-800/60 to-slate-800/30 border border-brand-teal/20 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-left"
          id="why-us-banner"
        >
          <div className="space-y-2 max-w-2xl">
            <h4 className="text-xl font-bold font-display text-white">
              {lang === 'en' ? 'Ready to hold the steering wheel?' : 'क्या आप स्टीयरिंग व्हील पकड़ने के लिए तैयार हैं?'}
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              {lang === 'en' 
                ? 'Join thousands of satisfied explorers who have traveled to Patratu Valley, Hundru Falls, and Jonha Falls with complete privacy.'
                : 'हजारों संतुष्ट खोजकर्ताओं में शामिल हों जिन्होंने पूरी गोपनीयता के साथ पतरातू घाटी, हुंडरू फॉल्स और जोन्हा फॉल्स की यात्रा की है।'}
            </p>
          </div>
          <a
            href="#cars"
            className="flex-shrink-0 bg-brand-teal hover:bg-brand-teal-hover text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all cursor-pointer whitespace-nowrap"
          >
            {lang === 'en' ? 'Pick a Car Now' : 'अभी कार चुनें'}
          </a>
        </motion.div>

      </div>
    </section>
  );
}
