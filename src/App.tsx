import React, { useState } from 'react';
import { NavView } from './types';
import { SeoSchema } from './components/SeoSchema';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedServices } from './components/FeaturedServices';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutPreview } from './components/AboutPreview';
import { Testimonials } from './components/Testimonials';
import { FaqSection } from './components/FaqSection';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { BookConsultationModal } from './components/BookConsultationModal';
import { AboutPage } from './components/AboutPage';
import { ContactView } from './components/ContactView';
import { JoinTeamView } from './components/JoinTeamView';

export default function App() {
  const [currentView, setCurrentView] = useState<NavView>('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<string>('actinic-keratoses');

  const handleOpenBooking = (serviceId?: string) => {
    if (serviceId) {
      setBookingServiceId(serviceId);
    }
    setIsBookingOpen(true);
  };

  const handleExploreServices = () => {
    setCurrentView('home');
    setTimeout(() => {
      const el = document.getElementById('featured-services-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A2820] flex flex-col font-sans">
      {/* Dynamic SEO JSON-LD Schema */}
      <SeoSchema />

      {/* Primary Header Navigation */}
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* View Switcher */}
      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <Hero
              onOpenBooking={() => handleOpenBooking()}
              onExploreServices={handleExploreServices}
            />

            <FeaturedServices
              onOpenBookingWithService={(serviceId) => handleOpenBooking(serviceId)}
            />

            <WhyChooseUs />

            <AboutPreview
              onNavigateAbout={(view) => setCurrentView(view)}
            />

            <Testimonials />

            <FaqSection />

            <CtaBanner
              onOpenBooking={() => handleOpenBooking()}
            />
          </>
        )}

        {currentView === 'about' && (
          <AboutPage
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentView === 'contact' && (
          <ContactView />
        )}

        {currentView === 'join' && (
          <JoinTeamView />
        )}
      </main>

      {/* Footer */}
      <Footer
        currentView={currentView}
        setCurrentView={setCurrentView}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Interactive Consultation Booking Modal */}
      <BookConsultationModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedServiceId={bookingServiceId}
      />
    </div>
  );
}
