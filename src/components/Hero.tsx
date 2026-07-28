import React from 'react';
import { HERO_IMAGE } from '../data/clinicData';
import { Calendar, ArrowRight, ShieldCheck, Star, Sparkles, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onExploreServices }) => {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F5] py-16 lg:py-24 border-b border-[#E2E8E4]">
      {/* Background Gradient & Pattern */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#EAF1ED] via-transparent to-transparent opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF1ED] border border-[#C5D8CC] text-[#2D4F3C] text-xs font-semibold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-[#2D4F3C]" />
              <span>Doctor-Led UK Medical Aesthetics Clinic</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A2820] leading-[1.15] font-normal">
              Precision Skin Health &amp; <br />
              <span className="italic text-[#2D4F3C] font-light">Natural Restoration</span>
            </h1>

            {/* Paragraph Description */}
            <p className="text-base sm:text-lg text-[#3E5245] max-w-2xl leading-relaxed font-light">
              Experience bespoke medical dermatology and advanced aesthetic care at Spire Aesthetics. Specialist GMC-registered clinical protocols tailored for{' '}
              <a href="https://spireaesthetics.co.uk/actinic-keratoses/" className="font-medium text-[#1A2820] underline hover:text-[#2D4F3C] transition">
                Actinic Keratoses treatment
              </a>
              ,{' '}
              <a href="https://spireaesthetics.co.uk/age-spots-removal/" className="font-medium text-[#1A2820] underline hover:text-[#2D4F3C] transition">
                Age Spots removal
              </a>
              , and{' '}
              <a href="https://spireaesthetics.co.uk/ultimate-skin-tightening-treatment/" className="font-medium text-[#1A2820] underline hover:text-[#2D4F3C] transition">
                Ultimate Skin Tightening
              </a>
              .
            </p>

            {/* Trust Bullet List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-[#273B30]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2D4F3C] shrink-0" />
                <span>GMC &amp; NMC Registered Practitioners</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2D4F3C] shrink-0" />
                <span>CQC Regulated Clinic Safety</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2D4F3C] shrink-0" />
                <span>FDA-Approved Clinical Technologies</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2D4F3C] shrink-0" />
                <span>Windsor &amp; Northampton Facilities</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="https://spireaesthetics.co.uk/book-a-consultation/"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center justify-center gap-2.5 bg-[#2D4F3C] hover:bg-[#1A2820] text-white px-7 py-3.5 rounded-full text-base font-medium transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer group"
                id="hero-cta-primary"
              >
                <Calendar className="w-5 h-5 text-amber-200" />
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://spireaesthetics.co.uk/"
                onClick={(e) => {
                  onExploreServices();
                }}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#EAF1ED] text-[#2D4F3C] border border-[#B8CEBF] px-6 py-3.5 rounded-full text-base font-medium transition-all duration-200 cursor-pointer shadow-sm"
                id="hero-cta-secondary"
              >
                <Sparkles className="w-4 h-4 text-[#2D4F3C]" />
                <span>Explore Featured Services</span>
              </a>
            </div>

            {/* Rating & Social Proof Pill */}
            <div className="pt-6 border-t border-[#E2E8E4] flex items-center gap-6">
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <div className="text-xs text-[#4A5D50]">
                <span className="font-bold text-[#1A2820]">4.9 / 5.0</span> Rating based on <span className="underline font-medium text-[#1A2820]">380+ Verified Patient Reviews</span>
              </div>
            </div>

          </div>

          {/* Right Hero Image Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white group">
              <img
                src={HERO_IMAGE}
                alt="Spire Aesthetics Clinic Interior"
                referrerPolicy="no-referrer"
                className="w-full h-[420px] sm:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A2820]/70 via-transparent to-transparent" />

              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-white/50 text-[#1A2820] shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5C7063]">
                      Lead Clinical Director
                    </p>
                    <p className="font-serif text-lg font-bold text-[#1A2820] mt-0.5">
                      Dr. Eleanor Spire, MBChB
                    </p>
                    <p className="text-xs text-[#3E5245]">GMC Registered • Aesthetic Dermatology</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#2D4F3C] text-white flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 text-amber-200" />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Metric Badge */}
            <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-white p-4 rounded-2xl shadow-xl border border-[#E2E8E4] hidden sm:flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EAF1ED] flex items-center justify-center text-[#2D4F3C]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-serif font-bold text-[#1A2820] leading-none">10,000+</p>
                <p className="text-[11px] text-[#5C7063] font-medium mt-0.5">Treatments Completed</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
