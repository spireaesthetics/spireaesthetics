import React, { useState } from 'react';
import { ServiceDetail } from '../types';
import { X, Clock, Calendar, CheckCircle2, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';

interface ServiceDetailModalProps {
  service: ServiceDetail | null;
  onClose: () => void;
  onBookService: (serviceId: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookService,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'steps' | 'suitability'>('overview');

  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-[#FAF8F5] rounded-3xl shadow-2xl overflow-hidden border border-[#D5E2D9] max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="relative bg-[#2D4F3C] text-white p-6 sm:p-8 shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-amber-200 text-xs font-semibold tracking-wider uppercase mb-2">
            {service.badge}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
            {service.title}
          </h2>
          <p className="text-emerald-100 text-sm mt-1 font-light">
            {service.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-emerald-200 pt-2 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-300" /> Duration: {service.duration}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Recovery: {service.recovery}
            </span>
            <span>•</span>
            <span className="font-semibold text-white">From {service.priceFrom}</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#E2E8E4] bg-white px-6 pt-3 shrink-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-3 px-4 text-sm font-medium transition-colors border-b-2 cursor-pointer ${
              activeTab === 'overview'
                ? 'border-[#2D4F3C] text-[#2D4F3C] font-semibold'
                : 'border-transparent text-[#5C7063] hover:text-[#1A2820]'
            }`}
          >
            Overview &amp; Benefits
          </button>
          <button
            onClick={() => setActiveTab('steps')}
            className={`pb-3 px-4 text-sm font-medium transition-colors border-b-2 cursor-pointer ${
              activeTab === 'steps'
                ? 'border-[#2D4F3C] text-[#2D4F3C] font-semibold'
                : 'border-transparent text-[#5C7063] hover:text-[#1A2820]'
            }`}
          >
            Clinical Procedure
          </button>
          <button
            onClick={() => setActiveTab('suitability')}
            className={`pb-3 px-4 text-sm font-medium transition-colors border-b-2 cursor-pointer ${
              activeTab === 'suitability'
                ? 'border-[#2D4F3C] text-[#2D4F3C] font-semibold'
                : 'border-transparent text-[#5C7063] hover:text-[#1A2820]'
            }`}
          >
            Who Is It For?
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#1A2820] mb-2">
                  About this Treatment
                </h3>
                <p className="text-sm text-[#3E5245] leading-relaxed">
                  {service.fullDescription}
                </p>
              </div>

              {service.medicalNote && (
                <div className="p-4 rounded-2xl bg-[#EAF1ED] border border-[#C5D8CC] flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-[#2D4F3C] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#273B30] font-medium leading-normal">
                    <strong>Medical Standard Note:</strong> {service.medicalNote}
                  </p>
                </div>
              )}

              <div>
                <h4 className="font-serif text-lg font-semibold text-[#1A2820] mb-3">
                  Key Clinical Benefits
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-[#273B30]">
                      <CheckCircle2 className="w-4 h-4 text-[#2D4F3C] shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'steps' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl font-semibold text-[#1A2820] mb-2">
                The 3-Stage Treatment Journey
              </h3>
              <div className="space-y-4">
                {service.procedureSteps.map((step, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-2xl bg-white border border-[#E2E8E4] flex items-start gap-4 shadow-sm"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#2D4F3C] text-amber-200 flex items-center justify-center font-serif font-bold text-sm shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-[#1A2820]">
                        {step.title}
                      </h4>
                      <p className="text-xs text-[#5C7063] mt-1 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'suitability' && (
            <div className="space-y-6">
              <h3 className="font-serif text-xl font-semibold text-[#1A2820] mb-2">
                Ideal Candidate Profile
              </h3>
              <ul className="space-y-2.5">
                {service.suitableFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#3E5245]">
                    <CheckCircle2 className="w-4 h-4 text-[#2D4F3C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E2E8E4] space-y-2 text-xs text-[#5C7063]">
                <p><strong>Expected Results Duration:</strong> {service.resultsLast}</p>
                <p><strong>Post-Care Guidance:</strong> Full aftercare protocol provided during consultation.</p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer CTA */}
        <div className="p-6 bg-white border-t border-[#E2E8E4] flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <div>
            <span className="text-xs text-[#5C7063]">Consultation &amp; Treatment from</span>
            <p className="font-serif text-2xl font-bold text-[#1A2820] leading-none">
              {service.priceFrom}
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={service.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full border border-[#B8CEBF] text-xs font-semibold text-[#2D4F3C] hover:bg-[#FAF8F5] transition cursor-pointer text-center"
            >
              Visit Official Service Page
            </a>
            <a
              href="https://spireaesthetics.co.uk/book-a-consultation/"
              onClick={() => {
                onClose();
                onBookService(service.id);
              }}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#2D4F3C] hover:bg-[#1A2820] text-white px-6 py-2.5 rounded-full text-sm font-medium transition cursor-pointer shadow-md"
            >
              <Calendar className="w-4 h-4 text-amber-200" />
              <span>Book This Treatment</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
