import React, { useState } from 'react';
import { NavView } from '../types';
import { Calendar, Menu, X } from 'lucide-react';

interface HeaderProps {
  currentView: NavView;
  setCurrentView: (view: NavView) => void;
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView, onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; view: NavView; url: string }[] = [
    { label: 'Home', view: 'home', url: 'https://spireaesthetics.co.uk/' },
    { label: 'About', view: 'about', url: 'https://spireaesthetics.co.uk/about/' },
    { label: 'Contact', view: 'contact', url: 'https://spireaesthetics.co.uk/contact-us/' },
  ];

  const handleNavClick = (e: React.MouseEvent, view: NavView) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E2E8E4] transition-all">
      {/* Main Header Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="https://spireaesthetics.co.uk/"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
          id="header-brand-logo"
        >
          <img
            src="https://spireaesthetics.co.uk/wp-content/uploads/2019/10/spireaesthetics-logo.png"
            alt="Spire Aesthetics Premier Cosmetic Clinic"
            className="h-12 sm:h-14 w-auto object-contain transition-opacity group-hover:opacity-90"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8" id="desktop-main-nav">
          {navItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <a
                key={item.view}
                href={item.url}
                onClick={(e) => handleNavClick(e, item.view)}
                className={`text-sm font-medium transition-colors relative py-1 cursor-pointer ${
                  isActive
                    ? 'text-[#2D4F3C] font-semibold'
                    : 'text-[#4A5D50] hover:text-[#1A2820]'
                }`}
                id={`nav-item-${item.view}`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#2D4F3C] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Header CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="https://spireaesthetics.co.uk/book-a-consultation/"
            onClick={(e) => {
              // Allow opening modal in SPA or following link if opened directly
              onOpenBooking();
            }}
            className="inline-flex items-center justify-center gap-2 bg-[#2D4F3C] hover:bg-[#1A2820] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm hover:shadow-md cursor-pointer active:scale-[0.98]"
            id="header-cta-book"
          >
            <Calendar className="w-4 h-4 text-amber-200" />
            Book Consultation
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-[#1A2820] hover:bg-[#EAF1ED] focus:outline-none transition-colors"
          aria-label="Toggle navigation menu"
          id="mobile-menu-toggle"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-b border-[#E2E8E4] px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <a
                key={item.view}
                href={item.url}
                onClick={(e) => handleNavClick(e, item.view)}
                className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  currentView === item.view
                    ? 'bg-[#EAF1ED] text-[#2D4F3C] font-semibold'
                    : 'text-[#273B30] hover:bg-[#F2F6F3]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-[#E2E8E4]">
            <a
              href="https://spireaesthetics.co.uk/book-a-consultation/"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#2D4F3C] text-white py-3 rounded-xl text-base font-medium shadow-sm hover:bg-[#1A2820] transition"
            >
              <Calendar className="w-5 h-5 text-amber-200" />
              Book Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
