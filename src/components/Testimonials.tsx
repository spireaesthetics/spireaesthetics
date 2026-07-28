import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/clinicData';
import { Star, ShieldCheck, Quote, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [filterTreatment, setFilterTreatment] = useState<string>('all');

  const filteredTestimonials = filterTreatment === 'all'
    ? TESTIMONIALS
    : TESTIMONIALS.filter(t => t.treatment.toLowerCase().includes(filterTreatment.toLowerCase()));

  return (
    <section className="py-20 bg-[#F4F7F5] border-b border-[#E2E8E4] relative overflow-hidden" id="testimonials-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF1ED] text-[#2D4F3C] text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2D4F3C]" />
            Verified Patient Experiences
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A2820] font-normal">
            Real Results &amp; Honest Patient Feedback
          </h2>

          <p className="text-base text-[#4A5D50] leading-relaxed font-light">
            Read first-hand accounts from patients who underwent Actinic Keratoses management, Age Spots laser clearance, or Ultimate Skin Tightening at our clinics.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            <button
              onClick={() => setFilterTreatment('all')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                filterTreatment === 'all'
                  ? 'bg-[#2D4F3C] text-white shadow-sm'
                  : 'bg-white text-[#5C7063] hover:bg-[#EAF1ED]'
              }`}
            >
              All Treatments ({TESTIMONIALS.length})
            </button>
            <button
              onClick={() => setFilterTreatment('actinic')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                filterTreatment === 'actinic'
                  ? 'bg-[#2D4F3C] text-white shadow-sm'
                  : 'bg-white text-[#5C7063] hover:bg-[#EAF1ED]'
              }`}
            >
              Actinic Keratoses
            </button>
            <button
              onClick={() => setFilterTreatment('age')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                filterTreatment === 'age'
                  ? 'bg-[#2D4F3C] text-white shadow-sm'
                  : 'bg-white text-[#5C7063] hover:bg-[#EAF1ED]'
              }`}
            >
              Age Spots Removal
            </button>
            <button
              onClick={() => setFilterTreatment('skin')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                filterTreatment === 'skin'
                  ? 'bg-[#2D4F3C] text-white shadow-sm'
                  : 'bg-white text-[#5C7063] hover:bg-[#EAF1ED]'
              }`}
            >
              Skin Tightening
            </button>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredTestimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white p-8 rounded-3xl border border-[#E2E8E4] shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#E2E8E4]" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#1A2820]">5.0 Verified</span>
                </div>

                <p className="text-sm sm:text-base text-[#1A2820] font-serif italic leading-relaxed">
                  "{t.quote}"
                </p>

                <p className="text-xs sm:text-sm text-[#4A5D50] leading-relaxed font-light">
                  {t.fullStory}
                </p>
              </div>

              {/* Author & Treatment Footer */}
              <div className="pt-4 border-t border-[#F0F4F1] flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-[#1A2820] flex items-center gap-1.5">
                    {t.author}
                    {t.verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2D4F3C]" title="Verified Patient" />
                    )}
                  </p>
                  <p className="text-[#5C7063]">{t.location}</p>
                </div>

                <div className="text-right">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#EAF1ED] text-[#2D4F3C] font-semibold text-[11px]">
                    {t.treatment}
                  </span>
                  <p className="text-[#8A9A86] text-[10px] mt-1">{t.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
