import React, { useState } from 'react';
import logoImg from '../assets/spireaesthetics-logo.png';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'light', className = '' }) => {
  const [imgError, setImgError] = useState(false);
  const isDark = variant === 'dark';

  return (
    <div className={`inline-flex items-center ${className}`}>
      {!imgError ? (
        <div
          className={`inline-flex items-center px-3 py-1.5 rounded-xl border transition-all ${
            isDark
              ? 'bg-[#142019] border-white/20 shadow-inner'
              : 'bg-[#1A2820] border-[#C5A059]/40 shadow-sm hover:border-[#C5A059]'
          }`}
        >
          <img
            src={logoImg}
            alt="Spire Aesthetics Premier Cosmetic Clinic"
            onError={() => setImgError(true)}
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </div>
      ) : (
        <div className="flex items-center gap-2.5">
          {/* Spire Emerald & Gold Icon Emblem */}
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A2820] to-[#2D4F3C] border border-[#C5A059]/50 shadow-sm shrink-0">
            <svg
              className="w-6 h-6 text-[#E0C078]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L15 8L12 22L9 8L12 2Z" fill="currentColor" fillOpacity="0.25" />
              <path d="M12 2L19 12L12 18L5 12L12 2Z" />
              <circle cx="12" cy="12" r="2" fill="currentColor" />
            </svg>
          </div>

          {/* Typography */}
          <div className="flex flex-col leading-none">
            <div className="flex items-baseline gap-1.5">
              <span
                className={`font-serif text-xl font-bold tracking-tight ${
                  isDark ? 'text-white' : 'text-[#1A2820]'
                }`}
              >
                SPIRE
              </span>
              <span
                className={`font-sans text-xs font-semibold tracking-[0.25em] uppercase ${
                  isDark ? 'text-[#E0C078]' : 'text-[#2D4F3C]'
                }`}
              >
                Aesthetics
              </span>
            </div>
            <span
              className={`text-[9px] font-sans font-medium tracking-widest uppercase mt-1 ${
                isDark ? 'text-emerald-200/70' : 'text-[#5C7063]'
              }`}
            >
              Premier Cosmetic Clinic
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
