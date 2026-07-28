import React from 'react';
import { Calendar, ShieldCheck, ArrowRight, Phone } from 'lucide-react';

interface CtaBannerProps {
  onOpenBooking: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-16 bg-[#2D4F3C] text-white relative overflow-hidden">
      {/* Soft overlay pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/5 border border-white/15 rounded-3xl p-8 sm:p-12 lg:p-16 backdrop-blur-md flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold tracking-wider uppercase border border-white/20">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              Start Your Skin Journey Today
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight">
              Ready to Consult with Our GMC-Registered Medical Team?
            </h2>

            <p className="text-emerald-100 text-sm sm:text-base font-light leading-relaxed">
              Book a comprehensive 30-minute skin consultation at our Windsor or Northampton clinics. Receive tailored advice on Actinic Keratoses management, Age Spots laser clearance, or Ultimate Skin Tightening.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <a
              href="https://spireaesthetics.co.uk/book-a-consultation/"
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FAF8F5] hover:bg-white text-[#1A2820] px-8 py-4 rounded-full font-serif font-bold text-base transition-all shadow-xl hover:shadow-2xl cursor-pointer group"
              id="cta-banner-book-now"
            >
              <Calendar className="w-5 h-5 text-[#2D4F3C]" />
              <span>Book Consultation Now</span>
              <ArrowRight className="w-4 h-4 text-[#2D4F3C] group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="tel:03300100092"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10 text-white px-6 py-4 rounded-full font-sans font-medium text-sm transition"
            >
              <Phone className="w-4 h-4 text-amber-200" />
              <span>Call Us: 03300 100 092</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
