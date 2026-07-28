import React from 'react';
import { NavView } from '../types';
import { ShieldCheck, Sparkles, ArrowUp, Calendar, ArrowRight } from 'lucide-react';

interface FooterProps {
  currentView: NavView;
  setCurrentView: (view: NavView) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView, onOpenBooking }) => {
  const handleNav = (view: NavView) => {
    if (view === 'book') {
      onOpenBooking();
    } else {
      setCurrentView(view);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A2820] text-emerald-100/80 pt-16 pb-12 border-t border-emerald-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <a href="https://spireaesthetics.co.uk/" className="inline-block hover:opacity-90 transition">
              <img
                src="https://spireaesthetics.co.uk/wp-content/uploads/2019/10/spireaesthetics-logo.png"
                alt="Spire Aesthetics Premier Cosmetic Clinic"
                className="h-12 sm:h-14 w-auto object-contain bg-white/95 p-1.5 rounded-md shadow-sm"
                referrerPolicy="no-referrer"
              />
            </a>

            <p className="text-xs text-emerald-100/70 leading-relaxed font-light">
              Spire Aesthetics is a premier UK doctor-led aesthetic medical clinic providing evidence-based skin health, Actinic Keratoses management, Age Spots laser clearance, and Ultimate Skin Tightening.
            </p>

            <div className="pt-2 text-xs text-amber-200 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              <span>GMC Registered • CQC Regulated Standard</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <p className="font-serif text-lg font-semibold text-white">Navigation</p>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://spireaesthetics.co.uk/"
                  onClick={() => handleNav('home')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="https://spireaesthetics.co.uk/about/"
                  onClick={() => handleNav('about')}
                  className="hover:text-white transition cursor-pointer"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="https://spireaesthetics.co.uk/book-a-consultation/"
                  onClick={() => handleNav('book')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Book Consultation
                </a>
              </li>
              <li>
                <a
                  href="https://spireaesthetics.co.uk/contact-us/"
                  onClick={() => handleNav('contact')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="https://spireaesthetics.co.uk/join-our-team/"
                  onClick={() => handleNav('join')}
                  className="hover:text-white transition cursor-pointer text-amber-200 font-medium"
                >
                  Join Our Team
                </a>
              </li>
            </ul>
          </div>

          {/* Featured Services */}
          <div className="lg:col-span-3 space-y-3">
            <p className="font-serif text-lg font-semibold text-white">Featured Services</p>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://spireaesthetics.co.uk/actinic-keratoses/"
                  className="flex items-center gap-1.5 hover:text-white transition"
                >
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  <span>Actinic Keratoses Treatment</span>
                </a>
              </li>
              <li>
                <a
                  href="https://spireaesthetics.co.uk/age-spots-removal/"
                  className="flex items-center gap-1.5 hover:text-white transition"
                >
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  <span>Age Spots Removal</span>
                </a>
              </li>
              <li>
                <a
                  href="https://spireaesthetics.co.uk/ultimate-skin-tightening-treatment/"
                  className="flex items-center gap-1.5 hover:text-white transition"
                >
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  <span>Ultimate Skin Tightening Treatment</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Book Consultation Column */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-serif text-lg font-semibold text-white">Book Consultation</p>
            <p className="text-xs text-emerald-100/70 leading-relaxed font-light">
              Schedule a comprehensive 30-minute skin assessment with our GMC &amp; NMC registered clinicians.
            </p>
            <a
              href="https://spireaesthetics.co.uk/book-a-consultation/"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-white text-[#1A2820] px-5 py-3 rounded-full text-xs font-semibold transition-all shadow-md hover:shadow-lg cursor-pointer group"
              id="footer-book-consultation-btn"
            >
              <Calendar className="w-4 h-4 text-[#2D4F3C]" />
              <span>Book Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#2D4F3C] group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

        </div>

        {/* Bottom Bar & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-emerald-100/50">
          <p>© {new Date().getFullYear()} Spire Aesthetics UK. All rights reserved. Registered Medical Aesthetics Practice.</p>
          
          <div className="flex items-center gap-4">
            <p className="hidden md:block">Medical Disclaimer: Results vary per individual skin profile following clinical consultation.</p>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
