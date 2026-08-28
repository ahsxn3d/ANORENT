"use client";
import React, { createContext, useContext, useState } from 'react';

interface BookingContextType {
  isBookingOpen: boolean;
  selectedClass?: string;
  isRulesOpen: boolean;
  openBooking: (className?: string) => void;
  closeBooking: () => void;
  openRules: () => void;
  closeRules: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: React.ReactNode }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<string | undefined>(undefined);
  const [isRulesOpen, setIsRulesOpen] = useState(false);

  const openBooking = (className?: string) => {
    setSelectedClass(className);
    setIsBookingOpen(true);
  };

  const closeBooking = () => setIsBookingOpen(false);
  const openRules = () => setIsRulesOpen(true);
  const closeRules = () => setIsRulesOpen(false);

  return (
    <BookingContext.Provider
      value={{
        isBookingOpen,
        selectedClass,
        isRulesOpen,
        openBooking,
        closeBooking,
        openRules,
        closeRules,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
