import React, { useState } from 'react';
import { FEATURED_SERVICES, CLINIC_LOCATIONS } from '../data/clinicData';
import { X, Calendar, Clock, MapPin, UserCheck, ShieldCheck, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

interface BookConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

export const BookConsultationModal: React.FC<BookConsultationModalProps> = ({
  isOpen,
  onClose,
  preselectedServiceId = 'actinic-keratoses',
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedServiceId, setSelectedServiceId] = useState(preselectedServiceId);
  const [selectedLocation, setSelectedLocation] = useState(CLINIC_LOCATIONS[0].name);
  const [selectedDate, setSelectedDate] = useState('2026-08-05');
  const [selectedTime, setSelectedTime] = useState('10:30');
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [medicalNotes, setMedicalNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const currentService = FEATURED_SERVICES.find((s) => s.id === selectedServiceId) || FEATURED_SERVICES[0];

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(4); // Success step
    }, 1000);
  };

  const resetAndClose = () => {
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#FAF8F5] rounded-3xl shadow-2xl overflow-hidden border border-[#D5E2D9] max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#2D4F3C] text-white p-6 sm:p-8 shrink-0 relative">
          <button
            onClick={resetAndClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4 text-amber-300" />
            <span>Spire Aesthetics Medical Consultation</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
            Book Your Clinical Consultation
          </h2>
          <div className="flex items-center justify-between gap-2 mt-2">
            <p className="text-emerald-100 text-xs sm:text-sm font-light">
              30-minute thorough skin assessment with our GMC/NMC registered clinicians.
            </p>
            <a
              href="https://spireaesthetics.co.uk/book-a-consultation/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-amber-200 underline hover:text-white shrink-0 ml-2"
            >
              Open Official Booking
            </a>
          </div>

          {/* Stepper Progress Indicator */}
          {step < 4 && (
            <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10 text-xs">
              <span className={`px-2.5 py-0.5 rounded-full ${step === 1 ? 'bg-amber-300 text-[#1A2820] font-bold' : 'bg-white/15 text-white'}`}>
                1. Service
              </span>
              <span className="opacity-40">•</span>
              <span className={`px-2.5 py-0.5 rounded-full ${step === 2 ? 'bg-amber-300 text-[#1A2820] font-bold' : 'bg-white/15 text-white'}`}>
                2. Location &amp; Time
              </span>
              <span className="opacity-40">•</span>
              <span className={`px-2.5 py-0.5 rounded-full ${step === 3 ? 'bg-amber-300 text-[#1A2820] font-bold' : 'bg-white/15 text-white'}`}>
                3. Patient Details
              </span>
            </div>
          )}
        </div>

        {/* Modal Body Steps */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#1A2820]">
                  Select Required Clinical Treatment
                </h3>
                <p className="text-xs text-[#5C7063] mt-1">
                  Choose the service you wish to consult on today.
                </p>
              </div>

              <div className="space-y-3">
                {FEATURED_SERVICES.map((s) => {
                  const isSelected = s.id === selectedServiceId;
                  return (
                    <div
                      key={s.id}
                      onClick={() => setSelectedServiceId(s.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        isSelected
                          ? 'border-[#2D4F3C] bg-[#EAF1ED] shadow-sm'
                          : 'border-[#E2E8E4] bg-white hover:border-[#B8CEBF]'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold uppercase text-[#2D4F3C] bg-white px-2 py-0.5 rounded border border-[#C5D8CC]">
                            {s.badge}
                          </span>
                          <span className="text-xs text-[#5C7063]">From {s.priceFrom}</span>
                        </div>
                        <p className="font-serif font-bold text-base text-[#1A2820]">
                          {s.title}
                        </p>
                        <p className="text-xs text-[#4A5D50] line-clamp-1">
                          {s.shortDescription}
                        </p>
                      </div>

                      <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-[#2D4F3C] bg-[#2D4F3C] text-white' : 'border-[#C5D8CC]'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-200" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 bg-[#2D4F3C] hover:bg-[#1A2820] text-white px-6 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer"
                >
                  <span>Next: Choose Location</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#1A2820]">
                  Select Clinic &amp; Preferred Schedule
                </h3>
                <p className="text-xs text-[#5C7063] mt-1">
                  Choose your preferred clinic facility and date.
                </p>
              </div>

              {/* Clinic Selection */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider">
                  Preferred Clinic Facility
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CLINIC_LOCATIONS.map((loc, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedLocation(loc.name)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        selectedLocation === loc.name
                          ? 'border-[#2D4F3C] bg-[#EAF1ED]'
                          : 'border-[#E2E8E4] bg-white'
                      }`}
                    >
                      <p className="font-serif font-bold text-sm text-[#1A2820]">{loc.name}</p>
                      <p className="text-xs text-[#5C7063] mt-1">{loc.address}</p>
                      <p className="text-[11px] text-[#2D4F3C] font-semibold mt-2">{loc.hours}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Date & Time Picker */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#C5D8CC] bg-white text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                    Preferred Slot
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#C5D8CC] bg-white text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                  >
                    <option value="09:30">09:30 AM</option>
                    <option value="10:30">10:30 AM</option>
                    <option value="11:45">11:45 AM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="15:30">03:30 PM</option>
                    <option value="17:00">05:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-5 py-2 rounded-full border border-[#B8CEBF] text-xs font-semibold text-[#3E5245] hover:bg-white cursor-pointer"
                >
                  Back
                </button>

                <button
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 bg-[#2D4F3C] hover:bg-[#1A2820] text-white px-6 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer"
                >
                  <span>Next: Patient Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleSubmitBooking} className="space-y-4">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#1A2820]">
                  Patient Information
                </h3>
                <p className="text-xs text-[#5C7063] mt-1">
                  Confidential details required for clinical registration.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mrs. Sarah Jenkins"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#C5D8CC] bg-white text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 07700 900123"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#C5D8CC] bg-white text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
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
                  placeholder="e.g. sarah@example.co.uk"
                  value={patientEmail}
                  onChange={(e) => setPatientEmail(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#C5D8CC] bg-white text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                  Skin Concerns / Medical Background (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Mention any specific lesions, age spots, skin laxity areas, or allergies..."
                  value={medicalNotes}
                  onChange={(e) => setMedicalNotes(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#C5D8CC] bg-white text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                />
              </div>

              <div className="p-3 rounded-xl bg-[#EAF1ED] border border-[#C5D8CC] text-xs text-[#273B30] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2D4F3C] shrink-0" />
                <span>Your information is held under strict NHS/GMC data confidentiality standards.</span>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-2 rounded-full border border-[#B8CEBF] text-xs font-semibold text-[#3E5245] hover:bg-white cursor-pointer"
                >
                  Back
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 bg-[#2D4F3C] hover:bg-[#1A2820] text-white px-8 py-3 rounded-full text-sm font-semibold transition cursor-pointer shadow-md disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Processing...</span>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4 text-amber-200" />
                      <span>Confirm Consultation Request</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {step === 4 && (
            <div className="text-center py-8 space-y-6 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-[#EAF1ED] text-[#2D4F3C] flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10 text-[#2D4F3C]" />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-[#1A2820]">
                  Consultation Request Confirmed!
                </h3>
                <p className="text-sm text-[#3E5245] max-w-md mx-auto">
                  Thank you, <strong className="text-[#1A2820]">{patientName || 'Patient'}</strong>. Our clinical booking coordinator will contact you at <strong>{patientPhone || 'your phone number'}</strong> to confirm your appointment details.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#E2E8E4] text-left text-xs space-y-2 max-w-md mx-auto">
                <p className="font-bold text-[#1A2820] border-b border-[#F0F4F1] pb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#2D4F3C]" />
                  Booking Summary
                </p>
                <p><strong>Treatment:</strong> {currentService.title}</p>
                <p><strong>Clinic Facility:</strong> {selectedLocation}</p>
                <p><strong>Date &amp; Time:</strong> {selectedDate} at {selectedTime}</p>
              </div>

              <button
                onClick={resetAndClose}
                className="bg-[#2D4F3C] text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-[#1A2820] transition cursor-pointer"
              >
                Return to Spire Aesthetics
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
