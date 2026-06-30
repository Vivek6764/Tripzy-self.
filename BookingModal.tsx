import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, MapPin, ShieldAlert, Upload, CheckCircle2, ChevronRight, MessageSquare, AlertCircle } from 'lucide-react';
import { carsData, translations } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCarId?: string;
  lang: 'en' | 'hi';
}

export default function BookingModal({ isOpen, onClose, selectedCarId, lang }: BookingModalProps) {
  const t = translations[lang];
  const [carId, setCarId] = useState(selectedCarId || carsData[0].id);
  const [pickupDate, setPickupDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [pickupTime, setPickupTime] = useState('09:00');
  const [dropoffDate, setDropoffDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split('T')[0];
  });
  const [dropoffTime, setDropoffTime] = useState('09:00');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryOption, setDeliveryOption] = useState<'pickup' | 'doorstep'>('pickup');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  
  // Document uploads simulated state
  const [dlUploading, setDlUploading] = useState(false);
  const [dlUploaded, setDlUploaded] = useState(false);
  const [aadhaarUploading, setAadhaarUploading] = useState(false);
  const [aadhaarUploaded, setAadhaarUploaded] = useState(false);

  // Sync selected car from props when modal is opened
  useEffect(() => {
    if (selectedCarId) {
      setCarId(selectedCarId);
    }
  }, [selectedCarId]);

  if (!isOpen) return null;

  const currentCar = carsData.find(c => c.id === carId) || carsData[0];

  // Calculate days & pricing
  const d1 = new Date(pickupDate);
  const d2 = new Date(dropoffDate);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  const calculatedDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

  const rentalSubtotal = currentCar.pricePerDay * calculatedDays;
  const deliverySurcharge = deliveryOption === 'doorstep' ? 300 : 0;
  const grandTotal = rentalSubtotal + deliverySurcharge;

  // Simulator for uploads
  const simulateDlUpload = () => {
    setDlUploading(true);
    setTimeout(() => {
      setDlUploading(false);
      setDlUploaded(true);
    }, 1500);
  };

  const simulateAadhaarUpload = () => {
    setAadhaarUploading(true);
    setTimeout(() => {
      setAadhaarUploading(false);
      setAadhaarUploaded(true);
    }, 1500);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) {
      alert(lang === 'en' ? 'Please enter your Full Name and 10-digit Phone Number.' : 'कृपया अपना पूरा नाम और 10 अंकों का फ़ोन नंबर दर्ज करें।');
      return;
    }
    if (phone.length !== 10 || isNaN(Number(phone))) {
      alert(lang === 'en' ? 'Please enter a valid 10-digit Phone Number.' : 'कृपया एक वैध 10 अंकों का फ़ोन नंबर दर्ज करें।');
      return;
    }
    if (deliveryOption === 'doorstep' && !deliveryAddress) {
      alert(lang === 'en' ? 'Please enter delivery address.' : 'कृपया डिलीवरी का पता दर्ज करें।');
      return;
    }

    // Format final WhatsApp Reservation details
    const waText = `Hello Tripzy Ranchi!\n\n` +
                 `I have completed the online self-drive reservation request:\n\n` +
                 `• Customer: ${fullName}\n` +
                 `• Contact Phone: ${phone}\n` +
                 `• Vehicle: ${currentCar.name} (${currentCar.category})\n` +
                 `• Rental Dates: From ${pickupDate} (${pickupTime}) to ${dropoffDate} (${dropoffTime})\n` +
                 `• Total Days: ${calculatedDays} ${calculatedDays === 1 ? 'Day' : 'Days'}\n` +
                 `• Delivery Type: ${deliveryOption === 'doorstep' ? `Doorstep Delivery (Address: ${deliveryAddress})` : 'Self-Pickup'}\n` +
                 `• Documents Pre-verified: ${dlUploaded ? '✓ DL Uploaded' : '✗ DL Pending'}, ${aadhaarUploaded ? '✓ Aadhaar Uploaded' : '✗ Aadhaar Pending'}\n` +
                 `• Est. Cost: INR ${grandTotal.toLocaleString()}\n\n` +
                 `Please hold this fleet for me. Looking forward to your confirmation!`;

    const encodedText = encodeURIComponent(waText);
    const finalUrl = `https://wa.me/919234273063?text=${encodedText}`;
    window.open(finalUrl, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
        
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black"
          id="modal-backdrop"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto z-10 border border-slate-100"
          id="booking-modal-panel"
        >
          {/* Header */}
          <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-100 flex items-center justify-between z-10">
            <div>
              <h3 className="text-xl font-bold font-display text-slate-800">
                {t.modalTitle}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {t.modalSub}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 transition-colors cursor-pointer"
              id="modal-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleBookingSubmit} className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Input Details (7 Cols) */}
            <div className="lg:col-span-7 space-y-5 text-left">
              
              {/* Select Car Option */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  {lang === 'en' ? 'Selected Car Model' : 'चयनित कार मॉडल'}
                </label>
                <select
                  value={carId}
                  onChange={(e) => setCarId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-2.5 px-3 text-slate-800 font-medium cursor-pointer text-sm"
                >
                  {carsData.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name} - ₹{c.pricePerDay}/day ({c.category})
                    </option>
                  ))}
                </select>
              </div>

              {/* Personal details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    {t.labelName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Vivek Verma"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-2.5 px-3 text-slate-800 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    {t.labelPhInput} *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    pattern="[0-9]{10}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9234273063"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-2.5 px-3 text-slate-800 font-mono text-sm"
                  />
                </div>
              </div>

              {/* Date selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Pickup Date & Time */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    {lang === 'en' ? 'Pickup Date' : 'पिकअप की तारीख'}
                  </label>
                  <div className="flex gap-2">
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
                      className="w-full bg-slate-50 border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-2.5 px-3 text-slate-800 text-xs cursor-pointer"
                    />
                    <select
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-2 text-slate-800 text-xs cursor-pointer"
                    >
                      <option value="09:00">09:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="15:00">03:00 PM</option>
                      <option value="18:00">06:00 PM</option>
                      <option value="21:00">09:00 PM</option>
                    </select>
                  </div>
                </div>

                {/* Dropoff Date & Time */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    {lang === 'en' ? 'Dropoff Date' : 'ड्रॉपऑफ की तारीख'}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={dropoffDate}
                      min={pickupDate}
                      onChange={(e) => setDropoffDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-2.5 px-3 text-slate-800 text-xs cursor-pointer"
                    />
                    <select
                      value={dropoffTime}
                      onChange={(e) => setDropoffTime(e.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-2 text-slate-800 text-xs cursor-pointer"
                    >
                      <option value="09:00">09:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="15:00">03:00 PM</option>
                      <option value="18:00">06:00 PM</option>
                      <option value="21:00">09:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Delivery Option Setup */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  {t.labelDelivery}
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <div
                    onClick={() => setDeliveryOption('pickup')}
                    className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer flex gap-3 text-left ${
                      deliveryOption === 'pickup'
                        ? 'border-brand-teal bg-brand-teal/5'
                        : 'border-slate-100 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                      deliveryOption === 'pickup' ? 'border-brand-teal bg-brand-teal' : 'border-slate-300'
                    }`}>
                      {deliveryOption === 'pickup' && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{lang === 'en' ? 'Self Pickup' : 'स्व-पिकअप'}</p>
                      <p className="text-[10px] text-slate-500">{lang === 'en' ? 'Collect from Kantatoli Office' : 'कांटाटोली कार्यालय से प्राप्त करें'}</p>
                    </div>
                  </div>

                  <div
                    onClick={() => setDeliveryOption('doorstep')}
                    className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer flex gap-3 text-left ${
                      deliveryOption === 'doorstep'
                        ? 'border-brand-teal bg-brand-teal/5'
                        : 'border-slate-100 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                      deliveryOption === 'doorstep' ? 'border-brand-teal bg-brand-teal' : 'border-slate-300'
                    }`}>
                      {deliveryOption === 'doorstep' && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{lang === 'en' ? 'Doorstep Delivery' : 'घर पर डिलीवरी'}</p>
                      <p className="text-[10px] text-slate-500">{lang === 'en' ? 'Delivered to you (+₹300)' : 'आप तक पहुंचाई जाएगी (+₹300)'}</p>
                    </div>
                  </div>
                </div>

                {/* Delivery Address Field */}
                {deliveryOption === 'doorstep' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-3"
                  >
                    <input
                      type="text"
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder={lang === 'en' ? 'Enter full delivery address in Ranchi' : 'रांची में डिलीवरी का पूरा पता दर्ज करें'}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal rounded-xl py-2.5 px-3 text-slate-800 text-sm"
                    />
                  </motion.div>
                )}
              </div>

              {/* RTO Document Upload Simulator */}
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{t.docUploadSection}</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed">{t.docDesc}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Driving License Simulator */}
                  <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-700">{t.labelDL}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        {dlUploaded ? '✓ DL_FRONT.JPG' : 'No document selected'}
                      </p>
                    </div>
                    
                    {dlUploaded ? (
                      <div className="flex items-center gap-1 text-emerald-600 font-bold text-xs">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Verified</span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={simulateDlUpload}
                        disabled={dlUploading}
                        className="bg-brand-teal/10 hover:bg-brand-teal/20 text-brand-teal px-3 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{dlUploading ? 'Uploading...' : t.mockUploadBtn}</span>
                      </button>
                    )}
                  </div>

                  {/* Aadhaar Simulator */}
                  <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-700">{t.labelAadhaar}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        {aadhaarUploaded ? '✓ AADHAAR_CARD.JPG' : 'No document selected'}
                      </p>
                    </div>

                    {aadhaarUploaded ? (
                      <div className="flex items-center gap-1 text-emerald-600 font-bold text-xs">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Verified</span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={simulateAadhaarUpload}
                        disabled={aadhaarUploading}
                        className="bg-brand-teal/10 hover:bg-brand-teal/20 text-brand-teal px-3 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{aadhaarUploading ? 'Uploading...' : t.mockUploadBtn}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Calculated invoice and vehicle preview (5 Cols) */}
            <div className="lg:col-span-5 bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between">
              
              <div className="space-y-6">
                {/* Selected vehicle small panel */}
                <div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                    {lang === 'en' ? 'Selected Ride' : 'पसंदीदा वाहन'}
                  </span>
                  <div className="relative rounded-xl overflow-hidden aspect-video bg-slate-100 mb-3">
                    <img
                      src={currentCar.image}
                      alt={currentCar.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h4 className="font-bold text-base font-display text-slate-800 leading-tight">
                    {currentCar.name}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 capitalize">
                    {currentCar.category} Category • {currentCar.transmission[lang]} ({currentCar.fuel[lang]})
                  </p>
                </div>

                {/* Fee calculation breakdown */}
                <div className="space-y-3 pt-6 border-t border-slate-200/80 text-xs text-slate-600">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">
                    {lang === 'en' ? 'Fare Details' : 'किराया विवरण'}
                  </span>
                  
                  {/* Daily rent */}
                  <div className="flex justify-between items-center">
                    <span>₹{currentCar.pricePerDay} × {calculatedDays} {calculatedDays === 1 ? (lang === 'en' ? 'Day' : 'दिन') : (lang === 'en' ? 'Days' : 'दिन')}</span>
                    <span className="font-mono font-bold text-slate-700">₹{rentalSubtotal.toLocaleString()}</span>
                  </div>

                  {/* Delivery surcharge */}
                  {deliveryOption === 'doorstep' && (
                    <div className="flex justify-between items-center text-brand-teal font-medium">
                      <span>{lang === 'en' ? 'Home Delivery Surcharge' : 'घर पर डिलीवरी अधिभार'}</span>
                      <span className="font-mono font-bold">+₹300</span>
                    </div>
                  )}

                  {/* Refundable security deposit alert */}
                  <div className="flex justify-between items-center text-emerald-600 font-bold">
                    <span>{lang === 'en' ? 'Security Deposit' : 'सुरक्षा जमा राशि'}</span>
                    <span>{lang === 'en' ? '₹0 (Zero Deposit)' : '₹0 (कोई जमा राशि नहीं)'}</span>
                  </div>
                </div>
              </div>

              {/* Total Summary Footer of Column */}
              <div className="pt-6 border-t border-slate-200 mt-6 space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                      {t.totalPrice}
                    </p>
                    <p className="text-xs text-slate-400">{lang === 'en' ? 'Incl. all Jharkhand taxes' : 'झारखंड के सभी करों सहित'}</p>
                  </div>
                  <p className="text-2xl font-black font-mono text-slate-800">
                    ₹{grandTotal.toLocaleString()}
                  </p>
                </div>

                {/* CTA Action Button */}
                <button
                  type="submit"
                  className="w-full bg-brand-teal hover:bg-brand-teal-hover text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-brand-teal/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  id="modal-confirm-btn"
                >
                  <MessageSquare className="w-4.5 h-4.5 fill-white text-brand-teal" />
                  <span>{t.confirmBooking}</span>
                </button>

                <p className="text-[10px] text-slate-400 text-center">
                  {lang === 'en' 
                    ? 'Submit takes you securely to WhatsApp to finalize pick-up and security checklist.'
                    : 'पुष्टि करें दबाने पर आपको सुरक्षित व्हाट्सएप पर ले जाया जाएगा ताकि पिक-अप पूरा किया जा सके।'}
                </p>
              </div>

            </div>

          </form>
        </motion.div>

      </div>
    </AnimatePresence>
  );
}
