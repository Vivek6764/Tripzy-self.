import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Car, Calendar, UploadCloud, Compass } from 'lucide-react';
import { translations } from '../data';

interface BookingProcessProps {
  lang: 'en' | 'hi';
}

export default function BookingProcess({ lang }: BookingProcessProps) {
  const t = translations[lang];
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 'step-1',
      num: '01',
      icon: <Car className="w-6 h-6" />,
      title: t.step1Title,
      desc: t.step1Desc,
    },
    {
      id: 'step-2',
      num: '02',
      icon: <Calendar className="w-6 h-6" />,
      title: t.step2Title,
      desc: t.step2Desc,
    },
    {
      id: 'step-3',
      num: '03',
      icon: <UploadCloud className="w-6 h-6" />,
      title: t.step3Title,
      desc: t.step3Desc,
    },
    {
      id: 'step-4',
      num: '04',
      icon: <Compass className="w-6 h-6" />,
      title: t.step4Title,
      desc: t.step4Desc,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-teal bg-brand-teal/10 px-3.5 py-1.5 rounded-full">
            {lang === 'en' ? 'Seamless Workflow' : 'निर्बाध प्रक्रिया'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-800 tracking-tight" id="process-heading">
            {t.stepsTitle}
          </h2>
          <p className="text-slate-500 text-sm sm:text-base">
            {t.stepsSubtitle}
          </p>
          <div className="h-1 w-20 bg-brand-teal mx-auto rounded-full mt-4" />
        </div>

        {/* Process Steps Connection Row */}
        <div className="relative" id="process-container">
          {/* Horizontal connecting line on large screens */}
          <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-slate-200 -translate-y-1/2 hidden lg:block z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const isSelected = activeStep === index;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  onClick={() => setActiveStep(index)}
                  className={`bg-white border rounded-2xl p-6 text-left transition-all duration-300 relative cursor-pointer group select-none ${
                    isSelected
                      ? 'border-brand-teal shadow-xl ring-1 ring-brand-teal/20 scale-105'
                      : 'border-slate-100 hover:border-slate-200 shadow-sm'
                  }`}
                  id={`process-card-${step.id}`}
                >
                  {/* Step Badge */}
                  <div className="absolute top-4 right-4 font-mono font-black text-2xl text-slate-100 group-hover:text-brand-teal/10 transition-colors">
                    {step.num}
                  </div>

                  {/* Icon Circle */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 ${
                    isSelected
                      ? 'bg-brand-teal text-white shadow-lg shadow-brand-teal/30'
                      : 'bg-slate-50 text-slate-500 group-hover:bg-slate-100'
                  }`}>
                    {step.icon}
                  </div>

                  {/* Title & Desc */}
                  <h3 className={`text-lg font-bold font-display mb-2 transition-colors ${
                    isSelected ? 'text-brand-teal' : 'text-slate-800'
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    {step.desc}
                  </p>

                  {/* Current Active Dot */}
                  {isSelected && (
                    <span className="absolute bottom-4 right-4 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-teal opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-teal"></span>
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
