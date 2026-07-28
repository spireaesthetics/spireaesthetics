import React from 'react';
import { ACTINIC_KERATOSES_IMAGE } from '../data/clinicData';
import { ShieldCheck, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { NavView } from '../types';

interface AboutPreviewProps {
  onNavigateAbout: (view: NavView) => void;
}

export const AboutPreview: React.FC<AboutPreviewProps> = ({ onNavigateAbout }) => {
  return (
    <section className="py-20 bg-[#FAF8F5] border-b border-[#E2E8E4] relative" id="about-preview-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Image Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
              <img
                src={ACTINIC_KERATOSES_IMAGE}
                alt="Spire Aesthetics Clinical Practitioner"
                referrerPolicy="no-referrer"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A2820]/50 via-transparent to-transparent" />
            </div>

            {/* Floating Trust Card */}
            <div className="absolute -bottom-6 -right-2 sm:-right-6 bg-white p-5 rounded-2xl shadow-2xl border border-[#E2E8E4] max-w-xs hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#EAF1ED] flex items-center justify-center text-[#2D4F3C]">
                  <Award className="w-5 h-5 text-[#2D4F3C]" />
                </div>
                <div>
                  <p className="font-serif font-bold text-sm text-[#1A2820]">Save Face Accredited</p>
                  <p className="text-xs text-[#5C7063]">Government Approved Register</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF1ED] text-[#2D4F3C] text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#2D4F3C]" />
              Our Clinical Philosophy
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A2820] font-normal leading-tight">
              A Bespoke Medical Standard in UK Aesthetic Medicine
            </h2>

            <p className="text-base text-[#3E5245] leading-relaxed font-light">
              Spire Aesthetics was established to bridge the gap between clinical medical dermatology and luxury aesthetic care. We believe skin treatments should be grounded in medical evidence, delivered by registered medical professionals, and executed with artful subtlety.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm text-[#273B30]">
              <div className="p-4 rounded-2xl bg-white border border-[#E2E8E4] space-y-1">
                <p className="font-serif font-bold text-lg text-[#2D4F3C]">Dr-Led Consultation</p>
                <p className="text-xs text-[#5C7063]">In-depth skin assessment before any clinical procedure is recommended.</p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E2E8E4] space-y-1">
                <p className="font-serif font-bold text-lg text-[#2D4F3C]">Zero Presumptuous Packages</p>
                <p className="text-xs text-[#5C7063]">Honest advice on what your skin genuinely requires for optimum health.</p>
              </div>
            </div>

            <div className="space-y-2 pt-2 text-sm text-[#3E5245]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2D4F3C]" />
                <span>Specialist focus on pre-cancerous lesion clearance &amp; hyperpigmentation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2D4F3C]" />
                <span>State-of-the-art clinics in Royal Windsor and Cultural Quarter Northampton</span>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="https://spireaesthetics.co.uk/about/"
                onClick={() => onNavigateAbout('about')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D4F3C] hover:text-[#1A2820] group cursor-pointer"
              >
                <span>Read Full Spire Aesthetics Story &amp; Practitioner Credentials</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
