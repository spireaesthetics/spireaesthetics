import React, { useState } from 'react';
import logoImg from '../assets/spireaesthetics-logo.png';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'light', className = '' }) => {
  const [imgSrc, setImgSrc] = useState<string>(logoImg);
  const [imgError, setImgError] = useState<boolean>(false);
  const isDark = variant === 'dark';

  const handleImgError = () => {
    if (imgSrc !== '/spireaesthetics-logo.png') {
      // Fallback to public folder path if imported asset fails
      setImgSrc('/spireaesthetics-logo.png');
    } else {
      // If public folder path also fails, trigger vector SVG brand logo fallback
      setImgError(true);
    }
  };

  return (
    <div className={`inline-flex items-center ${className}`}>
      {!imgError ? (
        isDark ? (
          /* Dark theme container (e.g. Footer): white pill background so dark logo text is 100% visible */
          <div className="inline-flex items-center bg-white/95 px-3 py-1.5 rounded-xl border border-white/80 shadow-sm transition-all hover:bg-white">
            <img
              src={imgSrc}
              alt="Spire Aesthetics Premier Cosmetic Clinic"
              onError={handleImgError}
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </div>
        ) : (
          /* Light theme container (e.g. Header): rendered directly with crisp contrast */
          <img
            src={imgSrc}
            alt="Spire Aesthetics Premier Cosmetic Clinic"
            onError={handleImgError}
            className="h-10 sm:h-12 w-auto object-contain transition-opacity group-hover:opacity-90"
          />
        )
      ) : (
        /* Vector Brand Logo Fallback if image fails to load */
        <div className="flex items-center gap-2.5">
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
