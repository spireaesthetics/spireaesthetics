import React, { useState } from 'react';
import { CLINIC_LOCATIONS } from '../data/clinicData';
import { Phone, Mail, MapPin, Clock, ShieldCheck, CheckCircle2, Send } from 'lucide-react';

export const ContactView: React.FC = () => {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formLocation, setFormLocation] = useState(CLINIC_LOCATIONS[0].name);
  const [formService, setFormService] = useState('Actinic Keratoses Treatment');
  const [formMessage, setFormMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-20">
      
      {/* Header Banner */}
      <section className="bg-[#2D4F3C] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-200 text-xs font-semibold uppercase tracking-wider border border-white/20">
            <Mail className="w-4 h-4 text-amber-300" />
            Get In Touch
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl text-white font-normal leading-tight">
            Contact Spire Aesthetics UK
          </h1>

          <p className="text-emerald-100 text-base max-w-2xl mx-auto font-light leading-relaxed">
            Our medical receptionists and clinical booking team are on hand to answer your questions and schedule your consultation.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Location Cards */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <h2 className="font-serif text-3xl text-[#1A2820]">
                Clinic Locations
              </h2>
              <p className="text-xs text-[#5C7063]">
                Direct line and address details for our Berkshire and Northamptonshire facilities.
              </p>
            </div>

            <div className="space-y-6">
              {CLINIC_LOCATIONS.map((loc, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-[#E2E8E4] shadow-sm space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#EAF1ED] flex items-center justify-center text-[#2D4F3C] shrink-0">
                      <MapPin className="w-5 h-5 text-[#2D4F3C]" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-lg text-[#1A2820]">{loc.name}</h3>
                      <p className="text-xs text-[#5C7063] mt-0.5">{loc.address}, {loc.city}, {loc.postcode}</p>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs pt-3 border-t border-[#F0F4F1] text-[#3E5245]">
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#2D4F3C]" />
                      <a href={`tel:${loc.phone.replace(/\s/g, '')}`} className="font-semibold text-[#1A2820] hover:underline">
                        {loc.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#2D4F3C]" />
                      <span>{loc.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#2D4F3C]" />
                      <span>{loc.hours}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency & Confidentiality Note */}
            <div className="p-5 rounded-2xl bg-[#EAF1ED] border border-[#C5D8CC] text-xs text-[#273B30] space-y-2">
              <p className="font-bold text-[#1A2820] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2D4F3C]" />
                Medical Confidentiality
              </p>
              <p>
                All patient communications are treated with strict confidentiality in accordance with GMC guidelines and UK GDPR requirements.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#E2E8E4] shadow-sm space-y-6">
              
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#1A2820]">
                  Send an Online Enquiry
                </h2>
                <p className="text-xs text-[#5C7063] mt-1">
                  Submit your general enquiry or treatment question directly to our clinical coordination team.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-[#EAF1ED] border border-[#C5D8CC] text-center space-y-3 animate-fadeIn">
                  <CheckCircle2 className="w-12 h-12 text-[#2D4F3C] mx-auto" />
                  <h3 className="font-serif text-xl font-bold text-[#1A2820]">
                    Thank You for Contacting Us
                  </h3>
                  <p className="text-xs text-[#3E5245] max-w-sm mx-auto">
                    Your enquiry has been dispatched to our reception team at <strong>{formLocation}</strong>. We aim to respond within 24 business hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold text-[#2D4F3C] underline hover:text-[#1A2820]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Mrs. Jane Cooper"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full p-3 rounded-xl border border-[#C5D8CC] bg-[#FAF8F5] text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 07700 900456"
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        className="w-full p-3 rounded-xl border border-[#C5D8CC] bg-[#FAF8F5] text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. jane@example.co.uk"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#C5D8CC] bg-[#FAF8F5] text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                        Preferred Location
                      </label>
                      <select
                        value={formLocation}
                        onChange={(e) => setFormLocation(e.target.value)}
                        className="w-full p-3 rounded-xl border border-[#C5D8CC] bg-[#FAF8F5] text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                      >
                        {CLINIC_LOCATIONS.map((loc, i) => (
                          <option key={i} value={loc.name}>{loc.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                        Service Interest
                      </label>
                      <select
                        value={formService}
                        onChange={(e) => setFormService(e.target.value)}
                        className="w-full p-3 rounded-xl border border-[#C5D8CC] bg-[#FAF8F5] text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                      >
                        <option value="Actinic Keratoses Treatment">Actinic Keratoses Treatment</option>
                        <option value="Age Spots Removal">Age Spots Removal</option>
                        <option value="Ultimate Skin Tightening Treatment">Ultimate Skin Tightening Treatment</option>
                        <option value="General Consultation">General Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                      Message / Enquiry *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="How can Spire Aesthetics assist you today?"
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#C5D8CC] bg-[#FAF8F5] text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#2D4F3C] hover:bg-[#1A2820] text-white py-3.5 rounded-full text-sm font-bold transition shadow-md cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-amber-200" />
                    <span>Send Message to Spire Team</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </section>
    </div>
  );
};
