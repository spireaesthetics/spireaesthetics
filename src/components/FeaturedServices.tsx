import React, { useState } from 'react';
import { FEATURED_SERVICES } from '../data/clinicData';
import { ServiceDetail } from '../types';
import { ServiceDetailModal } from './ServiceDetailModal';
import { ArrowRight, Clock, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface FeaturedServicesProps {
  onOpenBookingWithService: (serviceId: string) => void;
}

export const FeaturedServices: React.FC<FeaturedServicesProps> = ({ onOpenBookingWithService }) => {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);

  return (
    <section className="py-20 bg-[#FAF8F5] relative overflow-hidden" id="featured-services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF1ED] text-[#2D4F3C] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#2D4F3C]" />
            Signature Clinical Services
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A2820] font-normal">
            Specialist Aesthetic &amp; Dermatology Treatments
          </h2>

          <p className="text-base text-[#4A5D50] leading-relaxed font-light">
            Each treatment protocol at Spire Aesthetics is medically formulated and tailored by our qualified clinicians to ensure optimal skin health, natural restoration, and total patient comfort.
          </p>
        </div>

        {/* 3 Featured Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {FEATURED_SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E2E8E4] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1"
              id={`service-card-${service.id}`}
            >
              {/* Service Image */}
              <div className="relative h-60 overflow-hidden bg-[#EAF1ED]">
                <img
                  src={service.image}
                  alt={service.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A2820]/60 via-transparent to-transparent" />
                
                {/* Badge Overlay */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-[#2D4F3C] border border-white/50 shadow-xs">
                  {service.badge}
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs text-emerald-200 font-medium">Starting from {service.priceFrom}</p>
                  <a
                    href={service.externalUrl}
                    className="font-serif text-2xl font-semibold text-white leading-tight mt-0.5 hover:underline block"
                  >
                    {service.title}
                  </a>
                </div>
              </div>

              {/* Service Content Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-sm text-[#3E5245] leading-relaxed line-clamp-3">
                    {service.shortDescription}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-[#F0F4F1]">
                    <div className="flex items-center gap-2 text-xs text-[#5C7063]">
                      <Clock className="w-3.5 h-3.5 text-[#2D4F3C]" />
                      <span><strong>Duration:</strong> {service.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#5C7063]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2D4F3C]" />
                      <span><strong>Recovery:</strong> {service.recovery}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-1.5 pt-2">
                    {service.benefits.slice(0, 2).map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2 text-xs text-[#273B30]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2D4F3C] shrink-0" />
                        <span className="truncate">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-4 border-t border-[#E2E8E4] flex items-center gap-3">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="flex-1 py-2.5 px-4 rounded-full border border-[#B8CEBF] text-xs font-semibold text-[#2D4F3C] hover:bg-[#EAF1ED] transition cursor-pointer text-center"
                    id={`view-details-${service.id}`}
                  >
                    Clinical Details
                  </button>

                  <a
                    href="https://spireaesthetics.co.uk/book-a-consultation/"
                    onClick={() => onOpenBookingWithService(service.id)}
                    className="py-2.5 px-5 rounded-full bg-[#2D4F3C] hover:bg-[#1A2820] text-white text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 shadow-xs"
                    id={`book-service-${service.id}`}
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-200" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(serviceId) => {
          setSelectedService(null);
          onOpenBookingWithService(serviceId);
        }}
      />
    </section>
  );
};
