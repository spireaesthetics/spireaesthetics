import React from 'react';
import { WHY_CHOOSE_US } from '../data/clinicData';
import { ShieldCheck, Sparkles, UserCheck, Award, HeartHandshake, Clock, Shield } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-amber-300" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-amber-300" />;
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-amber-300" />;
      case 'Award': return <Award className="w-6 h-6 text-amber-300" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-amber-300" />;
      case 'Clock': return <Clock className="w-6 h-6 text-amber-300" />;
      default: return <Shield className="w-6 h-6 text-amber-300" />;
    }
  };

  return (
    <section className="py-20 bg-[#2D4F3C] text-white relative overflow-hidden" id="why-choose-us-section">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-200 text-xs font-semibold uppercase tracking-wider border border-white/15">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
            The Spire Clinical Standard
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal">
            Why Discerning Patients Choose Spire Aesthetics
          </h2>

          <p className="text-base text-emerald-100/90 leading-relaxed font-light">
            Founded on principles of medical rigor and subtle aesthetic artistry, our practice delivers safe, natural, and long-lasting dermatological transformations.
          </p>
        </div>

        {/* 6 Grid Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 group hover:-translate-y-1 backdrop-blur-xs flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-amber-400/20 transition-colors">
                  {getIcon(item.iconName)}
                </div>

                <h3 className="font-serif text-xl font-semibold text-white leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm text-emerald-100/80 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-amber-200 font-medium">
                <span>Clinical Protocol Assured</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
