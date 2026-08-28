"use client";

import React, { useState, useEffect } from 'react';
import { DealBar } from './DealBar';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WhatsAppWidget } from './WhatsAppWidget';
import { BookingModal } from './BookingModal';
import { ClubRulesModal } from './ClubRulesModal';
import { BackgroundEffects } from './BackgroundEffects';
import { BookingProvider, useBooking } from './BookingContext';
import { SmoothScroll } from './SmoothScroll';

const LayoutContent = ({ children }: { children: React.ReactNode }) => {
  const { isBookingOpen, selectedClass, isRulesOpen, openBooking, closeBooking, openRules, closeRules } = useBooking();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <BackgroundEffects />

      <div className="fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 pointer-events-none">
        <div
          className={`w-full transition-all duration-500 overflow-hidden pointer-events-auto ${
            isScrolled
              ? 'max-h-0 opacity-0 -translate-y-full'
              : 'max-h-24 opacity-100 translate-y-0'
          }`}
        >
          <DealBar />
        </div>

        <div className="pointer-events-auto w-full">
          <Navbar
            isScrolled={isScrolled}
            onBookTrial={openBooking}
            onOpenRules={openRules}
          />
        </div>
      </div>

      <div className="relative z-10 w-full pt-16 sm:pt-20">
        {children}
      </div>

      <Footer
        onBookTrial={() => openBooking()}
        onOpenRules={openRules}
      />

      <WhatsAppWidget />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={closeBooking}
        defaultClass={selectedClass}
      />

      <ClubRulesModal
        isOpen={isRulesOpen}
        onClose={closeRules}
      />
    </>
  );
};

export const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SmoothScroll>
      <BookingProvider>
        <LayoutContent>{children}</LayoutContent>
      </BookingProvider>
    </SmoothScroll>
  );
};
