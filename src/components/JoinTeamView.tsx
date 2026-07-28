import React, { useState } from 'react';
import { CAREER_ROLES } from '../data/clinicData';
import { CareerRole } from '../types';
import { Briefcase, CheckCircle2, ShieldCheck, HeartHandshake, Award, Send, ArrowRight, UserCheck } from 'lucide-react';

export const JoinTeamView: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<CareerRole | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantCvText, setApplicantCvText] = useState('');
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
            <Briefcase className="w-4 h-4 text-amber-300" />
            Careers at Spire Aesthetics
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl text-white font-normal leading-tight">
            Join Our Clinical &amp; Aesthetic Team
          </h1>

          <p className="text-emerald-100 text-base max-w-2xl mx-auto font-light leading-relaxed">
            Be part of a doctor-led practice dedicated to patient safety, clinical excellence, and natural aesthetic results in Windsor and Northampton.
          </p>
        </div>
      </section>

      {/* Main Careers Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        {/* Why Join Spire Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-3xl border border-[#E2E8E4] space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-[#EAF1ED] flex items-center justify-center text-[#2D4F3C]">
              <Award className="w-5 h-5 text-[#2D4F3C]" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#1A2820]">Doctor-Led Mentorship</h3>
            <p className="text-xs text-[#5C7063] leading-relaxed">
              Work alongside GMC-registered medical directors and experienced nurse prescribers with regular CPD, training allowances, and clinical revalidation support.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E2E8E4] space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-[#EAF1ED] flex items-center justify-center text-[#2D4F3C]">
              <HeartHandshake className="w-5 h-5 text-[#2D4F3C]" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#1A2820]">Supportive Culture</h3>
            <p className="text-xs text-[#5C7063] leading-relaxed">
              We value reasonable appointment durations, ensuring our clinical team can give every patient unhurried, thorough care without pressure.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E2E8E4] space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-[#EAF1ED] flex items-center justify-center text-[#2D4F3C]">
              <ShieldCheck className="w-5 h-5 text-[#2D4F3C]" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#1A2820]">Competitive Compensation</h3>
            <p className="text-xs text-[#5C7063] leading-relaxed">
              Generous base salary packages, performance bonuses, complimentary aesthetic treatments, and private medical insurance contributions.
            </p>
          </div>
        </div>

        {/* Current Vacancies List */}
        <div className="space-y-8">
          <div>
            <span className="text-xs font-bold text-[#2D4F3C] uppercase tracking-wider">
              Opportunities
            </span>
            <h2 className="font-serif text-3xl text-[#1A2820] font-normal mt-1">
              Current Open Roles
            </h2>
          </div>

          <div className="space-y-6">
            {CAREER_ROLES.map((role) => (
              <div
                key={role.id}
                className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E2E8E4] shadow-sm hover:shadow-md transition-all space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F0F4F1] pb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold uppercase text-[#2D4F3C] bg-[#EAF1ED] px-2.5 py-0.5 rounded-md">
                        {role.department}
                      </span>
                      <span className="text-xs text-[#5C7063]">• {role.type}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#1A2820]">
                      {role.title}
                    </h3>
                    <p className="text-xs text-[#5C7063] mt-0.5">Location: {role.location}</p>
                  </div>

                  <button
                    onClick={() => setSelectedRole(role)}
                    className="inline-flex items-center justify-center gap-2 bg-[#2D4F3C] hover:bg-[#1A2820] text-white px-6 py-2.5 rounded-full text-xs font-bold transition cursor-pointer self-start sm:self-auto"
                  >
                    <span>Apply for Role</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-200" />
                  </button>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-[#3E5245] leading-relaxed">
                    {role.summary}
                  </p>

                  <div className="space-y-1.5 pt-2">
                    <p className="text-xs font-bold text-[#1A2820] uppercase tracking-wider">
                      Key Qualifications &amp; Expectations:
                    </p>
                    {role.requirements.map((req, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2 text-xs text-[#3E5245]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2D4F3C] shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application Modal / Form Section */}
        {selectedRole && (
          <div className="bg-white p-8 rounded-3xl border-2 border-[#2D4F3C] shadow-xl space-y-6 animate-fadeIn" id="application-form">
            <div className="flex items-center justify-between border-b border-[#E2E8E4] pb-4">
              <div>
                <span className="text-xs font-bold text-[#2D4F3C] uppercase">Career Application</span>
                <h3 className="font-serif text-2xl font-bold text-[#1A2820]">
                  Applying for: {selectedRole.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedRole(null)}
                className="text-xs font-semibold text-[#5C7063] hover:text-[#1A2820]"
              >
                Cancel
              </button>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-[#EAF1ED] border border-[#C5D8CC] text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#2D4F3C] mx-auto" />
                <h4 className="font-serif text-xl font-bold text-[#1A2820]">Application Received</h4>
                <p className="text-xs text-[#3E5245] max-w-md mx-auto">
                  Thank you, <strong>{applicantName}</strong>. Our clinical operations director will review your submission for the <strong>{selectedRole.title}</strong> role and contact you shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setSelectedRole(null);
                  }}
                  className="bg-[#2D4F3C] text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-[#1A2820]"
                >
                  Close Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sister Emma Watson"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#C5D8CC] text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 07700 900888"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#C5D8CC] text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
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
                    placeholder="e.g. emma@example.co.uk"
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#C5D8CC] text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1A2820] uppercase tracking-wider mb-1">
                    Cover Letter &amp; Clinical Background / Registration Number (GMC/NMC/NVQ) *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Outline your professional registration pin, years of aesthetic experience, and why you wish to join Spire Aesthetics..."
                    value={applicantCvText}
                    onChange={(e) => setApplicantCvText(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#C5D8CC] text-sm text-[#1A2820] focus:outline-none focus:ring-2 focus:ring-[#2D4F3C]"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRole(null)}
                    className="px-5 py-2.5 rounded-full border border-[#B8CEBF] text-xs font-semibold text-[#3E5245]"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#2D4F3C] hover:bg-[#1A2820] text-white px-7 py-2.5 rounded-full text-xs font-bold transition cursor-pointer shadow-md"
                  >
                    <Send className="w-4 h-4 text-amber-200" />
                    <span>Submit Candidate Application</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

      </section>
    </div>
  );
};
