import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Car, Phone, Globe } from 'lucide-react';
import { translations } from '../data';

interface HeaderProps {
  lang: 'en' | 'hi';
  setLang: (lang: 'en' | 'hi') => void;
  onBookNowClick: () => void;
}

export default function Header({ lang, setLang, onBookNowClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: t.navHome, href: '#home' },
    { name: t.navCars, href: '#cars' },
    { name: t.navWhyUs, href: '#why-choose-us' },
    { name: t.navSteps, href: '#how-it-works' },
    { name: t.navReviews, href: '#testimonials' },
    { name: t.navContact, href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2 group cursor-pointer"
            id="header-logo-link"
          >
            <div className={`p-2 rounded-xl transition-colors ${
              isScrolled ? 'bg-brand-teal text-white' : 'bg-white text-brand-dark'
            }`}>
              <Car className="w-6 h-6" />
            </div>
            <div>
              <span className={`text-2xl font-bold font-display tracking-tight transition-colors ${
                isScrolled ? 'text-brand-dark' : 'text-white'
              }`}>
                {t.brand}
              </span>
              <p className={`text-[9px] font-semibold tracking-wider uppercase -mt-1 transition-colors ${
                isScrolled ? 'text-brand-teal' : 'text-teal-300'
              }`}>
                {t.brandSub}
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" id="desktop-nav">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-sm font-semibold transition-all hover:text-brand-teal relative py-2 group ${
                  isScrolled ? 'text-slate-700' : 'text-white/90'
                }`}
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-teal transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-medium text-xs transition-all duration-200 cursor-pointer ${
                isScrolled
                  ? 'border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                  : 'border-white/20 text-white hover:bg-white/10 hover:border-white/40'
              }`}
              id="lang-toggle-desktop"
              title="Switch Language / भाषा बदलें"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'en' ? 'हिंदी (IN)' : 'English (US)'}
            </button>

            {/* Quick Call */}
            <a
              href="tel:+919234273063"
              className={`flex items-center gap-1.5 font-mono text-xs font-bold transition-colors ${
                isScrolled ? 'text-slate-800 hover:text-brand-teal' : 'text-white hover:text-teal-300'
              }`}
              id="header-phone-desktop"
            >
              <Phone className="w-4.5 h-4.5 text-brand-teal animate-pulse" />
              +91 92342 73063
            </a>

            {/* CTA Button */}
            <button
              onClick={onBookNowClick}
              className="bg-brand-teal hover:bg-brand-teal-hover text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
              id="header-book-btn-desktop"
            >
              {t.btnBookNow}
            </button>
          </div>

          {/* Mobile Right Bar */}
          <div className="flex lg:hidden items-center gap-3">
            {/* Lang toggle for mobile */}
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className={`p-2 rounded-lg border transition-all ${
                isScrolled
                  ? 'border-slate-200 text-slate-700'
                  : 'border-white/20 text-white'
              }`}
              id="lang-toggle-mobile"
            >
              <span className="text-xs font-bold">{lang === 'en' ? 'हिं' : 'EN'}</span>
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors focus:outline-none cursor-pointer ${
                isScrolled ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
              id="mobile-menu-toggle"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay & Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
              id="mobile-drawer-backdrop"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-white z-50 p-6 flex flex-col justify-between shadow-2xl lg:hidden"
              id="mobile-drawer-panel"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-brand-teal text-white rounded-xl">
                      <Car className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xl font-bold font-display text-brand-dark">
                        {t.brand}
                      </span>
                      <p className="text-[8px] font-semibold tracking-wider uppercase text-brand-teal -mt-1">
                        {t.brandSub}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
                    id="mobile-drawer-close"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="flex flex-col gap-4 mt-8" id="mobile-nav-links">
                  {navItems.map((item, index) => (
                    <motion.a
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="text-lg font-semibold text-slate-800 hover:text-brand-teal py-2 border-b border-slate-50 block transition-colors"
                    >
                      {item.name}
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="mt-auto border-t border-slate-100 pt-6 flex flex-col gap-4">
                <a
                  href="tel:+919234273063"
                  className="flex items-center justify-center gap-2 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl font-mono font-bold text-slate-800 transition-colors text-sm"
                  id="mobile-drawer-call"
                >
                  <Phone className="w-4 h-4 text-brand-teal animate-pulse" />
                  +91 92342 73063
                </a>

                <button
                  onClick={() => {
                    setIsOpen(false);
                    onBookNowClick();
                  }}
                  className="w-full bg-brand-teal hover:bg-brand-teal-hover text-white py-3.5 rounded-xl font-bold shadow-md text-center transition-colors cursor-pointer"
                  id="mobile-drawer-book-btn"
                >
                  {t.btnBookNow}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
