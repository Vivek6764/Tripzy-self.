import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, MessageSquare, Send, CheckCircle, ExternalLink } from 'lucide-react';
import { translations, carsData } from '../data';

interface ContactSectionProps {
  lang: 'en' | 'hi';
}

export default function ContactSection({ lang }: ContactSectionProps) {
  const t = translations[lang];
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    carId: carsData[0].id,
    durationDays: '2',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert(lang === 'en' ? 'Please fill in your Name and Phone Number' : 'कृपया अपना नाम और फ़ोन नंबर भरें');
      return;
    }

    // Find the chosen car
    const selectedCar = carsData.find(c => c.id === formData.carId) || carsData[0];

    // Format WhatsApp Message
    const greeting = `Hi Tripzy Ranchi!`;
    const body = `I would like to make a Self-Drive booking inquiry:\n\n` +
                 `• Name: ${formData.name}\n` +
                 `• Phone: ${formData.phone}\n` +
                 `• Car: ${selectedCar.name} (${selectedCar.category})\n` +
                 `• Est. Duration: ${formData.durationDays} Days\n` +
                 `• Notes: ${formData.notes || 'None'}\n\n` +
                 `Please confirm availability and booking procedure. Thanks!`;

    const encodedText = encodeURIComponent(body);
    const whatsappUrl = `https://wa.me/919234273063?text=${encodedText}`;

    setIsSubmitted(true);

    // Redirect to WhatsApp after 2 seconds
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setIsSubmitted(false);
    }, 2000);
  };

  const openDirectWhatsApp = () => {
    const defaultText = encodeURIComponent("Hi Tripzy Ranchi! I'm interested in booking a self-drive car rental. Please share the details.");
    window.open(`https://wa.me/919234273063?text=${defaultText}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-teal bg-brand-teal/15 border border-brand-teal/30 px-3.5 py-1.5 rounded-full">
            {lang === 'en' ? 'Get in Touch' : 'संपर्क सूत्र'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight" id="contact-heading">
            {t.contactTitle}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            {t.contactSubtitle}
          </p>
          <div className="h-1 w-20 bg-brand-teal mx-auto rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="contact-grid">
          
          {/* Panel 1: Contacts Info (Kantatoli Office and Phone/WA details) */}
          <div className="lg:col-span-5 space-y-8 text-left">
            
            {/* Info Card - Kantatoli Address */}
            <div className="bg-slate-800/40 border border-slate-800 p-6 rounded-2xl flex gap-5" id="contact-info-address">
              <div className="flex-shrink-0 w-12 h-12 bg-brand-teal/10 border border-brand-teal/20 rounded-xl flex items-center justify-center text-brand-teal">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  {t.labelAddress}
                </span>
                <p className="text-slate-200 font-medium text-sm md:text-base leading-relaxed">
                  {t.addressVal}
                </p>
                {/* Dynamic Google Maps Link */}
                <a
                  href="https://maps.google.com/?q=Rebloom+Implex+Kantatoli+Ranchi"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-teal hover:text-teal-300 pt-2 transition-colors"
                >
                  <span>{lang === 'en' ? 'View on Google Maps' : 'गूगल मैप्स पर देखें'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Info Card - Direct Call */}
            <div className="bg-slate-800/40 border border-slate-800 p-6 rounded-2xl flex gap-5" id="contact-info-phone">
              <div className="flex-shrink-0 w-12 h-12 bg-brand-teal/10 border border-brand-teal/20 rounded-xl flex items-center justify-center text-brand-teal">
                <Phone className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  {t.labelPhone}
                </span>
                <a
                  href="tel:+919234273063"
                  className="text-white hover:text-brand-teal font-bold font-mono text-xl block transition-colors"
                >
                  {t.phoneVal}
                </a>
                <p className="text-xs text-slate-500">
                  {lang === 'en' ? 'Call us anytime for road assistance or booking support.' : 'सड़क सहायता या बुकिंग सहायता के लिए किसी भी समय कॉल करें।'}
                </p>
              </div>
            </div>

            {/* Direct WhatsApp Instant Button */}
            <div className="bg-slate-800/40 border border-slate-800 p-6 rounded-2xl space-y-4" id="contact-info-wa">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                    {t.labelWhatsapp}
                  </span>
                  <span className="text-white font-bold text-sm md:text-base">
                    +91 92342 73063
                  </span>
                </div>
              </div>
              
              <button
                onClick={openDirectWhatsApp}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/10 transition-colors cursor-pointer text-sm"
                id="contact-wa-direct-btn"
              >
                <MessageSquare className="w-4 h-4 fill-white text-emerald-600" />
                <span>{t.whatsappText}</span>
              </button>
            </div>

          </div>

          {/* Panel 2: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-800/30 border border-slate-800 rounded-3xl p-6 md:p-8 text-left relative" id="contact-form-container">
              
              <h3 className="text-xl font-bold font-display text-white mb-6 flex items-center gap-2">
                <Send className="w-5 h-5 text-brand-teal" />
                <span>{t.contactFormTitle}</span>
              </h3>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-brand-teal/10 border border-brand-teal/20 rounded-2xl p-8 text-center space-y-4"
                >
                  <div className="w-14 h-14 bg-brand-teal/20 text-brand-teal rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 animate-bounce" />
                  </div>
                  <h4 className="text-lg font-bold font-display text-white">{lang === 'en' ? 'Preparing Direct Chat...' : 'सीधी चैट तैयार की जा रही है...'}</h4>
                  <p className="text-slate-300 text-xs sm:text-sm">
                    {t.successMsg}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4" id="contact-inquiry-form">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        {t.labelName} *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Vivek Verma"
                        className="w-full bg-slate-800 border border-slate-700 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-3 px-4 text-white text-sm"
                      />
                    </div>
                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        {t.labelPhInput} *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        maxLength={10}
                        pattern="[0-9]{10}"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. 9234273063"
                        className="w-full bg-slate-800 border border-slate-700 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-3 px-4 text-white font-mono text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Select Car */}
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        {lang === 'en' ? 'Select Fleet Vehicle' : 'वाहन चुनें'}
                      </label>
                      <select
                        name="carId"
                        value={formData.carId}
                        onChange={handleInputChange}
                        className="w-full bg-slate-800 border border-slate-700 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-3 px-4 text-white text-sm cursor-pointer"
                      >
                        {carsData.map(c => (
                          <option key={c.id} value={c.id} className="bg-slate-900">
                            {c.name} (Starts ₹{c.pricePerDay}/d)
                          </option>
                        ))}
                      </select>
                    </div>
                    {/* Duration */}
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        {lang === 'en' ? 'Expected Rental Days' : 'किराए के अपेक्षित दिन'}
                      </label>
                      <select
                        name="durationDays"
                        value={formData.durationDays}
                        onChange={handleInputChange}
                        className="w-full bg-slate-800 border border-slate-700 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-3 px-4 text-white text-sm cursor-pointer"
                      >
                        <option value="1">1 {lang === 'en' ? 'Day' : 'दिन'}</option>
                        <option value="2">2 {lang === 'en' ? 'Days' : 'दिन'}</option>
                        <option value="3">3 {lang === 'en' ? 'Days' : 'दिन'}</option>
                        <option value="5">5 {lang === 'en' ? 'Days' : 'दिन'}</option>
                        <option value="7">7 {lang === 'en' ? 'Days' : 'दिन'}</option>
                        <option value="10">10+ {lang === 'en' ? 'Days' : 'दिन'}</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes / Message */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      {lang === 'en' ? 'Additional Notes (Optional)' : 'अतिरिक्त विवरण (वैकल्पिक)'}
                    </label>
                    <textarea
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder={lang === 'en' ? 'Any specific requirement like commercial destination, child seat, etc.' : 'कोई विशिष्ट आवश्यकता जैसे वाणिज्यिक गंतव्य, बाल सीट, आदि।'}
                      className="w-full bg-slate-800 border border-slate-700 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-3 px-4 text-white text-sm"
                    />
                  </div>

                  {/* Submit Inquiry Button */}
                  <button
                    type="submit"
                    className="w-full bg-brand-teal hover:bg-brand-teal-hover text-white py-3.5 px-4 rounded-xl font-bold text-sm shadow-md shadow-brand-teal/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    id="contact-form-submit-btn"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.btnSubmitInquiry}</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
