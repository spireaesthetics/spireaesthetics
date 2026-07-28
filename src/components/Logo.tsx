import React from 'react';
import { SPIRE_LOGO_DATA_URL } from '../assets/logoBase64';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'light', className = '' }) => {
  const isDark = variant === 'dark';

  return (
    <div className={`inline-flex items-center ${className}`}>
      {isDark ? (
        /* Footer (Dark Theme): White background pill so the original logo's dark green text and emblem are crisp & 100% visible */
        <div className="inline-flex items-center bg-white/95 px-3.5 py-1.5 rounded-xl border border-white/90 shadow-sm transition-all hover:bg-white">
          <img
            src={SPIRE_LOGO_DATA_URL}
            alt="Spire Aesthetics Premier Cosmetic Clinic"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </div>
      ) : (
        /* Header (Light Theme): Original logo rendered directly on light background */
        <img
          src={SPIRE_LOGO_DATA_URL}
          alt="Spire Aesthetics Premier Cosmetic Clinic"
          className="h-10 sm:h-12 w-auto object-contain transition-opacity group-hover:opacity-90"
        />
      )}
    </div>
  );
};


