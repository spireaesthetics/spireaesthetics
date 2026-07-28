import React from 'react';
import { HERO_IMAGE, ACTINIC_KERATOSES_IMAGE, CLINIC_LOCATIONS } from '../data/clinicData';
import { ShieldCheck, Award, HeartHandshake, CheckCircle2, Calendar, MapPin, Sparkles } from 'lucide-react';

interface AboutPageProps {
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenBooking }) => {
  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-20">
      
      {/* Header Banner */}
      <section className="bg-[#2D4F3C] text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-200 text-xs font-semibold uppercase tracking-wider border border-white/20">
            <ShieldCheck className="w-4 h-4 text-amber-300" />
            About Spire Aesthetics UK
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-tight">
            Doctor-Led Clinical Excellence &amp; Skin Integrity
          </h1>

          <p className="text-emerald-100 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Discover the medical story, clinical standards, and lead practitioners behind Spire Aesthetics' reputation across Royal Windsor and Northampton.
          </p>
        </div>
      </section>

      {/* Main Story & Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold text-[#2D4F3C] uppercase tracking-widest">
              Our Founding Vision
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1A2820] font-normal leading-snug">
              Merging Dermatological Medicine with Aesthetic Harmony
            </h2>
            <p className="text-sm sm:text-base text-[#3E5245] leading-relaxed font-light">
              Spire Aesthetics was founded by Dr. Eleanor Spire, MBChB, following over a decade of clinical practice in medical dermatology and hospital medicine. Frustrated by the proliferation of unregulated cosmetic clinics lacking medical oversight, Dr. Spire established Spire Aesthetics as a sanctuary of clinical rigor and ethical patient care.
            </p>
            <p className="text-sm sm:text-base text-[#3E5245] leading-relaxed font-light">
              We specialise in non-surgical dermatological care—most notably the precise diagnosis and clearance of <strong className="text-[#1A2820] font-medium">Actinic Keratoses</strong>, advanced laser removal of <strong className="text-[#1A2820] font-medium">Age Spots</strong>, and deep dermal <strong className="text-[#1A2820] font-medium">Skin Tightening</strong> using RF and ultrasound.
            </p>

            <div className="p-5 rounded-2xl bg-[#EAF1ED] border border-[#C5D8CC] flex items-start gap-3">
              <Award className="w-6 h-6 text-[#2D4F3C] shrink-0 mt-0.5" />
              <div>
                <p className="font-serif font-bold text-base text-[#1A2820]">Save Face &amp; CQC Regulated</p>
                <p className="text-xs text-[#273B30] mt-0.5">
                  Our facilities are subject to stringent inspections, ensuring infection prevention, sterile medical suites, and practitioner revalidation.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={HERO_IMAGE}
                alt="Spire Aesthetics Clinic Environment"
                referrerPolicy="no-referrer"
                className="w-full h-[400px] sm:h-[480px] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Lead Practitioners Section */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#E2E8E4] space-y-8 shadow-sm">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#2D4F3C] uppercase tracking-wider">
              Clinical Leadership
            </span>
            <h2 className="font-serif text-3xl text-[#1A2820] font-normal">
              Meet Our Lead Practitioners
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E2E8E4] flex flex-col sm:flex-row items-center gap-6">
              <img
                src={ACTINIC_KERATOSES_IMAGE}
                alt="Dr Eleanor Spire"
                referrerPolicy="no-referrer"
                className="w-28 h-28 rounded-full object-cover shrink-0 border-2 border-[#2D4F3C]"
              />
              <div className="space-y-2 text-center sm:text-left">
                <span className="text-xs font-semibold uppercase text-[#2D4F3C] bg-white px-2 py-0.5 rounded border border-[#C5D8CC]">
                  Medical Director
                </span>
                <h3 className="font-serif text-xl font-bold text-[#1A2820]">
                  Dr. Eleanor Spire, MBChB, MSc
                </h3>
                <p className="text-xs text-[#5C7063]">
                  GMC Registered Medical Practitioner (No. 6149820). Specialist in dermatological cryosurgery, photodynamic therapy, and facial skin rejuvenation.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E2E8E4] flex flex-col sm:flex-row items-center gap-6">
              <div className="w-28 h-28 rounded-full bg-[#2D4F3C] text-amber-200 font-serif font-bold text-2xl flex items-center justify-center shrink-0 border-2 border-[#2D4F3C]">
                NMC
              </div>
              <div className="space-y-2 text-center sm:text-left">
                <span className="text-xs font-semibold uppercase text-[#2D4F3C] bg-white px-2 py-0.5 rounded border border-[#C5D8CC]">
                  Lead Aesthetic Nurse Prescriber
                </span>
                <h3 className="font-serif text-xl font-bold text-[#1A2820]">
                  Sister Hannah Whitmore, BSc (Hons)
                </h3>
                <p className="text-xs text-[#5C7063]">
                  NMC Registered Nurse Independent Prescriber. Over 12 years experience in high-energy laser therapies, IPL pigment removal, and RF skin tightening.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Locations Overview */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="font-serif text-3xl text-[#1A2820]">
              Our State-of-the-Art UK Facilities
            </h2>
            <p className="text-sm text-[#5C7063]">
              Visit our pristine clinical suites in Royal Windsor or Cultural Quarter Northampton.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CLINIC_LOCATIONS.map((loc, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-[#E2E8E4] space-y-4 shadow-sm">
                <div className="flex items-center gap-2 text-[#2D4F3C]">
                  <MapPin className="w-5 h-5 text-amber-500" />
                  <h3 className="font-serif font-bold text-xl text-[#1A2820]">{loc.name}</h3>
                </div>
                <p className="text-sm text-[#3E5245]">{loc.address}, {loc.city}, {loc.postcode}</p>
                <div className="pt-2 border-t border-[#F0F4F1] text-xs text-[#5C7063] space-y-1">
                  <p><strong>Telephone:</strong> {loc.phone}</p>
                  <p><strong>Opening Hours:</strong> {loc.hours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center pt-8">
          <a
            href="https://spireaesthetics.co.uk/book-a-consultation/"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 bg-[#2D4F3C] hover:bg-[#1A2820] text-white px-8 py-3.5 rounded-full text-base font-semibold transition cursor-pointer shadow-md"
          >
            <Calendar className="w-5 h-5 text-amber-200" />
            <span>Book Your Consultation Today</span>
          </a>
        </div>

      </section>
    </div>
  );
};
