import React from 'react';
import { motion } from 'motion/react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Tag, 
  ShieldCheck, 
  Headphones, 
  CalendarCheck, 
  Car, 
  Sparkles, 
  Compass, 
  Map, 
  CheckCircle2, 
  Key,
  Flame
} from 'lucide-react';

interface RanchiFlyerSectionProps {
  lang: 'en' | 'hi';
}

export default function RanchiFlyerSection({ lang }: RanchiFlyerSectionProps) {
  const isEn = lang === 'en';

  const handleWhatsAppClick = () => {
    const message = isEn 
      ? "Hello Tripzy, I saw your Ranchi Self Drive Car Rentals advertisement and want to book a car!" 
      : "नमस्ते ट्रिपज़ी, मैंने आपका रांची सेल्फ ड्राइव कार रेंटल विज्ञापन देखा और मैं कार बुक करना चाहता हूँ!";
    window.open(`https://wa.me/919234273063?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handlePhoneClick = () => {
    window.open('tel:+919234273063', '_self');
  };

  const handleMapClick = () => {
    window.open('https://maps.google.com/?q=Rebloom+Implex+Kantatoli+Ranchi', '_blank');
  };

  return (
    <section id="promo-flyer" className="py-20 bg-slate-950 text-white relative overflow-hidden">
      {/* Background gradients resembling high-end marketing glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-brand-teal/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-brand-teal bg-brand-teal/10 px-4 py-1.5 rounded-full inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-brand-teal" />
            {isEn ? 'Exclusive Ranchi Offer' : 'रांची विशेष ऑफर'}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white"
          >
            {isEn ? 'Our Official Ranchi Campaign' : 'हमारा आधिकारिक रांची अभियान'}
          </motion.h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            {isEn 
              ? 'Check out our featured digital poster. Get premium self-drive cars directly at Kantatoli, Ranchi with 24/7 localized support!'
              : 'हमारे विशेष डिजिटल पोस्टर को देखें। 24/7 स्थानीयकृत सहायता के साथ सीधे कांटाटोली, रांची में प्रीमियम सेल्फ-ड्राइव कारें प्राप्त करें!'}
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100px' }}
            viewport={{ once: true }}
            className="h-1 bg-brand-teal mx-auto rounded-full mt-4"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text and Highlights Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-brand-teal font-display font-bold tracking-widest text-sm uppercase block">
                {isEn ? 'Your Drive. Your Way.' : 'आपकी ड्राइव। आपका तरीका।'}
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight text-white">
                {isEn ? 'Escape the Ordinary.' : 'साधारण से बचें।'}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-cyan-300">
                  {isEn ? 'Experience the Extraordinary.' : 'असाधारण का अनुभव करें।'}
                </span>
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {isEn 
                  ? 'We are proud to serve Ranchi with top-tier, commercial insurance-certified self-drive vehicles. Pick up from Kantatoli or opt for doorstep home delivery.'
                  : 'हम व्यावसायिक बीमा-प्रमाणित सेल्फ-ड्राइव वाहनों के साथ रांची की सेवा करने पर गर्व महसूस करते हैं। कांटाटोली से पिकअप करें या डोरस्टेप होम डिलीवरी का विकल्प चुनें।'}
              </p>
            </div>

            {/* Quick stats / Features list matches the flyer exactly */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <div className="p-2 bg-brand-teal/10 rounded-lg text-brand-teal">
                  <Tag className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{isEn ? 'Best Prices' : 'सर्वोत्तम कीमतें'}</h4>
                  <p className="text-xs text-slate-400">{isEn ? 'No Hidden Charges' : 'कोई छुपा शुल्क नहीं'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <div className="p-2 bg-brand-teal/10 rounded-lg text-brand-teal">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{isEn ? 'Verified Cars' : 'सत्यापित कारें'}</h4>
                  <p className="text-xs text-slate-400">{isEn ? 'Complete Safety Certified' : 'पूर्ण सुरक्षा प्रमाणित'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <div className="p-2 bg-brand-teal/10 rounded-lg text-brand-teal">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{isEn ? '24x7 Support' : '24x7 समर्थन'}</h4>
                  <p className="text-xs text-slate-400">{isEn ? 'Always With You' : 'हमेशा आपके साथ'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <div className="p-2 bg-brand-teal/10 rounded-lg text-brand-teal">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{isEn ? 'Easy Booking' : 'आसान बुकिंग'}</h4>
                  <p className="text-xs text-slate-400">{isEn ? 'Quick & Hassle Free' : 'त्वरित और परेशानी मुक्त'}</p>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button 
                onClick={handleWhatsAppClick}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                {isEn ? 'Book Now via WhatsApp' : 'व्हाट्सएप के जरिए बुक करें'}
              </button>
              
              <button 
                onClick={handlePhoneClick}
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-3.5 rounded-xl transition-all border border-slate-700 flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                <Phone className="w-4 h-4" />
                {isEn ? 'Call +91 9234273063' : 'कॉल करें +91 9234273063'}
              </button>
            </div>
          </div>

          {/* Right Column: Recreated Interactive Digital Flyer Card */}
          <div className="lg:col-span-7 flex justify-center">
            <motion.div 
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 rounded-3xl border-2 border-brand-teal/40 overflow-hidden shadow-2xl relative"
            >
              
              {/* Flyer Top Header Accent */}
              <div className="h-2 bg-gradient-to-r from-brand-teal via-cyan-400 to-brand-teal" />

              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Brand & Logo Row */}
                <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 bg-brand-teal rounded-xl flex items-center justify-center font-display font-extrabold text-white text-xl shadow-lg shadow-brand-teal/20">
                      T
                    </div>
                    <div>
                      <h4 className="text-xl font-black font-display tracking-wider text-white">TRIPZY</h4>
                      <p className="text-[9px] text-brand-teal uppercase tracking-widest font-semibold">Rent. Drive. Discover.</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block">{isEn ? 'Your Drive.' : 'आपकी ड्राइव।'}</span>
                    <span className="text-xs font-display font-extrabold text-brand-teal block">{isEn ? 'Your Way.' : 'आपका तरीका।'}</span>
                  </div>
                </div>

                {/* Slogan and Highlight Banner */}
                <div className="text-center space-y-2">
                  <p className="text-xs uppercase font-extrabold tracking-wider text-brand-teal flex items-center justify-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-orange-500 fill-current animate-pulse" />
                    {isEn ? 'Escape the Ordinary.' : 'साधारण से बचें।'}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white uppercase leading-none">
                    {isEn ? 'EXPERIENCE THE EXTRAORDINARY.' : 'असाधारण का अनुभव करें।'}
                  </h3>
                  
                  {/* Yellow Highlight Banner */}
                  <div className="bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black font-display py-2 px-4 rounded-xl text-xs sm:text-sm tracking-wide shadow-md uppercase inline-block my-2">
                    {isEn ? 'Self Drive Car Rentals in Ranchi' : 'रांची में सेल्फ ड्राइव कार रेंटल्स'}
                  </div>
                </div>

                {/* Visual Imagery Box (SUV + Heritage Temple Backdrop representation) */}
                <div className="relative h-48 sm:h-56 rounded-2xl overflow-hidden group shadow-lg border border-slate-800">
                  
                  {/* We use an elegant high-quality SUV Unsplash picture representing the premium vehicle with visual overlay */}
                  <img 
                    src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800" 
                    alt="Tripzy Luxury SUV Ranchi" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent" />
                  
                  {/* Floating Temple Representation Logo / Icon Tag */}
                  <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md border border-slate-800 text-brand-teal px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-md">
                    <Compass className="w-3.5 h-3.5 animate-spin-slow" />
                    {isEn ? 'Explore Ranchi Heritage' : 'रांची धरोहर की सैर'}
                  </div>

                  {/* Floating Tagline on Right */}
                  <div className="absolute bottom-4 right-4 bg-slate-900/95 backdrop-blur-md border border-brand-teal/30 px-3 py-2 rounded-xl text-right max-w-[160px] shadow-lg">
                    <p className="text-[10px] text-slate-400 leading-tight">{isEn ? 'More Places.' : 'अधिक स्थान।'}</p>
                    <p className="text-[10px] text-slate-300 leading-tight font-medium">{isEn ? 'More Freedom.' : 'अधिक स्वतंत्रता।'}</p>
                    <p className="text-xs text-amber-400 font-bold leading-tight mt-0.5">{isEn ? 'More Memories.' : 'अधिक यादें।'}</p>
                  </div>
                </div>

                {/* Bullet Info Rows - Replicates the flyer bottom section */}
                <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800/80 space-y-3.5">
                  
                  {/* Choose Your Perfect Ride Label */}
                  <div className="text-center">
                    <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                      {isEn ? '— Choose Your Perfect Ride —' : '— अपनी आदर्श सवारी चुनें —'}
                    </p>
                  </div>

                  {/* Vehicle Types Row */}
                  <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-bold">
                    <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 hover:border-brand-teal/40 transition-colors">
                      <Car className="w-4 h-4 mx-auto mb-1 text-slate-400" />
                      {isEn ? 'Hatchbacks' : 'हैचबैक'}
                    </div>
                    <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 hover:border-brand-teal/40 transition-colors">
                      <Car className="w-4 h-4 mx-auto mb-1 text-slate-400" />
                      {isEn ? 'Sedans' : 'सेडान'}
                    </div>
                    <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 hover:border-brand-teal/40 transition-colors">
                      <Car className="w-4 h-4 mx-auto mb-1 text-slate-400" />
                      {isEn ? 'SUVs' : 'एसयूवी'}
                    </div>
                    <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 hover:border-brand-teal/40 transition-colors">
                      <Car className="w-4 h-4 mx-auto mb-1 text-slate-400" />
                      {isEn ? 'Luxury' : 'लक्ज़री'}
                    </div>
                  </div>

                  {/* Important Badges */}
                  <div className="flex flex-wrap gap-2 justify-center pt-1 text-[9px] text-slate-300">
                    <span className="bg-slate-950 px-2.5 py-1 rounded-full border border-slate-800/80 flex items-center gap-1 font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal animate-pulse" />
                      {isEn ? 'Daily | Weekly | Monthly' : 'दैनिक | साप्ताहिक | मासिक'}
                    </span>
                    <span className="bg-slate-950 px-2.5 py-1 rounded-full border border-slate-800/80 flex items-center gap-1 font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                      {isEn ? 'Pickup & Drop' : 'पिकअप और ड्रॉप उपलब्ध'}
                    </span>
                    <span className="bg-slate-950 px-2.5 py-1 rounded-full border border-slate-800/80 flex items-center gap-1 font-semibold text-amber-300">
                      <Key className="w-3 h-3 text-amber-400" />
                      {isEn ? 'No Hidden Charges' : 'कोई छुपा शुल्क नहीं'}
                    </span>
                  </div>
                </div>

                {/* Footer details with active CTAs */}
                <div className="space-y-3.5 pt-2 text-xs border-t border-slate-800">
                  
                  {/* Address Details */}
                  <div 
                    onClick={handleMapClick}
                    className="flex items-start gap-2.5 text-slate-300 hover:text-brand-teal transition-colors cursor-pointer group"
                  >
                    <MapPin className="w-4.5 h-4.5 text-brand-teal mt-0.5 group-hover:scale-110 transition-transform" />
                    <div>
                      <p className="font-bold text-white text-xs">{isEn ? 'Visit Us' : 'कार्यालय का पता'}</p>
                      <p className="text-[11px] text-slate-400 leading-normal group-hover:underline">
                        Rebloom Implex, Near Maruti Clinic, Kantatoli, Ranchi - 834001
                      </p>
                    </div>
                  </div>

                  {/* Contact Phone & WhatsApp details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div 
                      onClick={handlePhoneClick}
                      className="flex items-center gap-2.5 text-slate-300 hover:text-brand-teal transition-colors cursor-pointer bg-slate-950 p-2.5 rounded-xl border border-slate-800 group"
                    >
                      <Phone className="w-4 h-4 text-brand-teal group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-[9px] uppercase font-bold text-slate-400 leading-none">{isEn ? 'Call Us' : 'कॉल करें'}</p>
                        <p className="text-xs font-bold text-white mt-1">+91 9234273063</p>
                      </div>
                    </div>

                    <div 
                      onClick={handleWhatsAppClick}
                      className="flex items-center gap-2.5 text-slate-300 hover:text-emerald-400 transition-colors cursor-pointer bg-slate-950 p-2.5 rounded-xl border border-slate-800 group"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-500 fill-current group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-[9px] uppercase font-bold text-slate-400 leading-none">{isEn ? 'WhatsApp' : 'व्हाट्सएप'}</p>
                        <p className="text-xs font-bold text-white mt-1">+91 9234273063</p>
                      </div>
                    </div>
                  </div>

                  {/* Interactive booking button inside card */}
                  <button 
                    onClick={handleWhatsAppClick}
                    className="w-full bg-brand-teal hover:bg-brand-teal-hover text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-xs uppercase tracking-wider mt-4 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {isEn ? 'Book Now & Let the Journey Begin!' : 'अभी बुक करें और अपनी यात्रा शुरू करें!'}
                  </button>

                  <p className="text-[10px] text-slate-500 text-center uppercase tracking-widest font-semibold pt-1">
                    {isEn ? '★ Fuel Your Journey, Not Your Worries ★' : '★ अपनी यात्रा को ईंधन दें, अपनी चिंताओं को नहीं ★'}
                  </p>
                </div>

              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
