"use client";
import React from 'react';
import Link from "next/link";
import { MapPin, Phone, Clock, Instagram, Facebook, ArrowUp } from 'lucide-react';
import { GYM_INFO, WHATSAPP_LINK } from '../data/gymData';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BraveLogo } from './BraveLogo';

interface FooterProps {
  onBookTrial: () => void;
  onOpenRules: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBookTrial, onOpenRules }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-zinc-950 text-white pt-16 md:pt-24 pb-8 md:pb-12 overflow-hidden">
      {/* Top Gradient Fade to seamlessly bleed with background above */}
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-transparent via-zinc-950/60 to-zinc-950 pointer-events-none -translate-y-full" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

      {/* Subtle ambient gold radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-amber-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-3.5 sm:px-6">
        
        {/* Main Footer Container Card */}
        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-3xl p-5 sm:p-8 md:p-12 mb-8 md:mb-12 shadow-[0_10px_40px_rgba(0,0,0,0.7)]">
          
          {/* Top Brand Banner Row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/5">
            <Link href="/" className="inline-block group">
              <BraveLogo size="sm" showSubtitle={true} className="group-hover:scale-105 transition-transform" />
            </Link>
            <div className="flex items-center gap-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-amber-500 hover:border-amber-500/50 transition-colors text-xs"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-amber-500 hover:border-amber-500/50 transition-colors text-xs"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366] hover:text-zinc-950 transition-colors font-sans text-[11px] font-bold uppercase tracking-wider"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* 2 IN A ROW CARDS ON MOBILE (< lg) AND 4 COLS ON DESKTOP */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            
            {/* Card 1: About & Info */}
            <div className="bg-zinc-950/50 rounded-2xl p-3.5 sm:p-4 border border-white/5 flex flex-col justify-between">
              <div>
                <h4 className="font-sans text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-amber-500 mb-2">
                  Elite Arena
                </h4>
                <p className="font-sans text-[11px] sm:text-xs text-zinc-400 leading-relaxed">
                  Premier combat sports & hybrid athletic conditioning at Packages Mall, Lahore.
                </p>
              </div>
              <div className="pt-3">
                <button
                  onClick={onBookTrial}
                  className="text-left font-sans text-[10px] sm:text-xs font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider"
                >
                  &rarr; Claim Free Trial Pass
                </button>
              </div>
            </div>

            {/* Card 2: Quick Links */}
            <div className="bg-zinc-950/50 rounded-2xl p-3.5 sm:p-4 border border-white/5">
              <h4 className="font-sans text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-amber-500 mb-2">
                Quick Navigation
              </h4>
              <ul className="space-y-1.5 font-sans text-[11px] sm:text-xs text-zinc-300 font-bold uppercase tracking-wider">
                <li>
                  <Link href="/" className="hover:text-amber-400 transition-colors block truncate">
                    Home Arena
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-amber-400 transition-colors block truncate">
                    About Facility
                  </Link>
                </li>
                <li>
                  <Link href="/classes" className="hover:text-amber-400 transition-colors block truncate">
                    Combat & Classes
                  </Link>
                </li>
                <li>
                  <Link href="/personal-training" className="hover:text-amber-400 transition-colors block truncate">
                    Personal Training
                  </Link>
                </li>
                <li>
                  <button onClick={onOpenRules} className="hover:text-amber-400 transition-colors text-left cursor-pointer uppercase truncate block w-full">
                    Club Rules
                  </button>
                </li>
              </ul>
            </div>

            {/* Card 3: Timings & Schedule */}
            <div className="bg-zinc-950/50 rounded-2xl p-3.5 sm:p-4 border border-white/5">
              <h4 className="font-sans text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-amber-500 mb-2">
                Arena Hours
              </h4>
              <div className="space-y-2 text-[11px] sm:text-xs text-zinc-300">
                <div className="flex items-start gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white uppercase tracking-wider text-[10px] sm:text-xs">Mon - Sat</div>
                    <div className="text-zinc-400 text-[10px] sm:text-[11px]">{GYM_INFO.timings.weekdays}</div>
                  </div>
                </div>
                <div className="flex items-start gap-1.5 pt-1">
                  <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white uppercase tracking-wider text-[10px] sm:text-xs">Sunday</div>
                    <div className="text-zinc-400 text-[10px] sm:text-[11px]">{GYM_INFO.timings.sunday}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4: Location & Direct Call */}
            <div className="bg-zinc-950/50 rounded-2xl p-3.5 sm:p-4 border border-white/5 flex flex-col justify-between">
              <div>
                <h4 className="font-sans text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-amber-500 mb-2">
                  Visit Arena
                </h4>
                <div className="flex items-start gap-1.5 text-[11px] sm:text-xs text-zinc-400 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{GYM_INFO.fullAddress}</span>
                </div>
              </div>
              <div className="pt-2 border-t border-white/5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <a href={`tel:${GYM_INFO.phone}`} className="font-sans font-black text-[11px] sm:text-xs text-white hover:text-amber-400 transition-colors truncate">
                  {GYM_INFO.phone}
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[10px] sm:text-[11px] text-zinc-500 gap-3 px-2">
          <div>
            &copy; {new Date().getFullYear()} Brave Gym (Home of Champions). All Rights Reserved.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-zinc-400 hover:text-amber-400 transition-colors uppercase font-bold text-[10px] cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>

      </div>
    </footer>
  );
};
