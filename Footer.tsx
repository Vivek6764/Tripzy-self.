import React from 'react';
import { Car, Facebook, Instagram, Twitter, Shield, Heart } from 'lucide-react';
import { translations } from '../data';

interface FooterProps {
  lang: 'en' | 'hi';
}

export default function Footer({ lang }: FooterProps) {
  const t = translations[lang];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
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
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8" id="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-900" id="footer-grid">
          
          {/* Column 1: Brand details (4 cols) */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-2 group cursor-pointer" id="footer-logo">
              <div className="p-2 bg-brand-teal text-white rounded-xl">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-bold font-display text-white tracking-tight">
                  {t.brand}
                </span>
                <p className="text-[8px] font-semibold tracking-wider uppercase text-brand-teal -mt-1">
                  {t.brandSub}
                </p>
              </div>
            </a>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              {t.footerDesc}
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2" id="footer-socials">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-brand-teal text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-brand-teal text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-brand-teal text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick links (3 cols) */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="hover:text-brand-teal transition-colors">
                  {t.navHome}
                </a>
              </li>
              <li>
                <a href="#cars" onClick={(e) => handleNavClick(e, '#cars')} className="hover:text-brand-teal transition-colors">
                  {t.navCars}
                </a>
              </li>
              <li>
                <a href="#why-choose-us" onClick={(e) => handleNavClick(e, '#why-choose-us')} className="hover:text-brand-teal transition-colors">
                  {t.navWhyUs}
                </a>
              </li>
              <li>
                <a href="#how-it-works" onClick={(e) => handleNavClick(e, '#how-it-works')} className="hover:text-brand-teal transition-colors">
                  {t.navSteps}
                </a>
              </li>
              <li>
                <a href="#testimonials" onClick={(e) => handleNavClick(e, '#testimonials')} className="hover:text-brand-teal transition-colors">
                  {t.navReviews}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Docs (4 cols) */}
          <div className="lg:col-span-4 text-left space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">
              {t.legal}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-brand-teal" />
                <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-brand-teal transition-colors">
                  {t.privPolicy}
                </a>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-brand-teal" />
                <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-brand-teal transition-colors">
                  {t.termsCond}
                </a>
              </li>
            </ul>
            {/* Quick trust banner */}
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800/80 text-[11px] leading-relaxed text-slate-400">
              <p>
                <strong>{lang === 'en' ? 'Verified Partner:' : 'सत्यापित भागीदार:'}</strong> <br />
                {lang === 'en' 
                  ? 'TRIPZY commercial fleet operation adheres to motor vehicles safety directives in Jharkhand RTO.' 
                  : 'ट्रिपज़ी वाणिज्यिक बेड़े संचालन झारखंड आरटीओ में मोटर वाहन सुरक्षा निर्देशों का पालन करता है।'}
              </p>
            </div>
          </div>

        </div>

        {/* Footer Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" id="footer-bottom">
          <p>© {new Date().getFullYear()} {t.brand}. {t.rightsReserved}</p>
          <p className="flex items-center gap-1">
            <span>{lang === 'en' ? 'Made with' : 'प्रेमपूर्वक निर्मित'}</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
            <span>{lang === 'en' ? 'for self-drive travelers in Ranchi' : 'रांची में स्व-ड्राइव यात्रियों के लिए'}</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
