"use client";

import React from 'react';
import { useBooking } from './BookingContext';
import Link from 'next/link';
import { ArrowUpRight, Zap } from 'lucide-react';
import { ButterButton } from './ButterButton';
import { KineticText } from './KineticText';

export const Hero = () => {
  const { openBooking } = useBooking();

  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden px-4 py-20 bg-transparent">
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <span className="text-amber-500 text-xs md:text-sm font-bold uppercase tracking-[0.3em] mb-4 block drop-shadow-md">
          Packages Mall, Lahore Hub
        </span>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none mb-6 drop-shadow-2xl">
          Train Like An Athlete <br className="hidden sm:inline" />
          <span className="text-amber-500 drop-shadow-[0_0_35px_rgba(245,158,11,0.6)]">At The Home Of Champions</span>
        </h1>
        <div className="font-sans text-zinc-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow-sm min-h-[4rem]">
          <KineticText 
            text="Brave Gym is Lahore's premier combat sports and hybrid performance training facility."
            highlightWords={['premier', 'combat', 'sports', 'hybrid', 'performance']}
            highlightVariant="amber"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md sm:max-w-none mx-auto">
          <ButterButton
            variant="amber"
            size="lg"
            icon={<ArrowUpRight className="w-5 h-5" />}
            onClick={() => openBooking()}
          >
            BOOK FREE TRIAL
          </ButterButton>
          <Link href="/classes">
            <ButterButton
              variant="glass"
              size="lg"
              icon={<Zap className="w-5 h-5" />}
            >
              EXPLORE PROGRAMS
            </ButterButton>
          </Link>
        </div>
      </div>
    </section>
  );
};
