"use client";

import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Clock, Instagram, Facebook, ArrowUp } from 'lucide-react';
import { WHATSAPP_LINK, INSTAGRAM_LINK, FACEBOOK_LINK } from '../data/gymData';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BraveLogo } from './BraveLogo';

interface FooterProps {
  onBookTrial?: () => void;
  onOpenRules?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenRules }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-gradient-to-b from-transparent via-zinc-950/90 to-zinc-950 text-zinc-400 pt-28 pb-12 px-4 md:px-8 relative overflow-hidden">
      {/* Seamless Continuous Top Fade - ZERO separator lines */}
      <div className="absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-transparent via-zinc-950/40 to-transparent pointer-events-none -z-0" />

      {/* Ambient Diagonal Gradient Mesh Lighting Layer */}
      <div className="absolute inset-0 pointer-events-none -z-0 overflow-hidden">
        {/* Bottom-left primary orange/amber glow */}
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-amber-500/15 via-orange-600/10 to-transparent blur-3xl" />
        
        {/* Top-right subtle white/amber atmospheric highlight */}
        <div className="absolute -top-24 -right-24 w-[400px] h-[400px] rounded-full bg-gradient-to-bl from-white/[0.03] via-amber-400/[0.05] to-transparent blur-3xl" />
        
        {/* Full-width diagonal mesh overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-orange-950/20 via-transparent to-zinc-900/10 mix-blend-screen opacity-70" />
      </div>

      {/* Foreground Content Layer */}
      <div className="relative z-10">
        {/* Main Grid Content */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          {/* Column 1 & 2: Brand, Bio & Social Links */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-block group">
              <BraveLogo size="sm" showSubtitle={true} className="group-hover:scale-105 transition-transform duration-300" />
            </Link>
            
            <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-sm">
              Lahore&apos;s premier combat sports and hybrid performance training facility. Engineered for athletes, martial artists, and high-output fitness enthusiasts.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-zinc-900/90 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-amber-500 hover:border-amber-500/50 hover:bg-zinc-800 transition-all duration-300 shadow-md"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={FACEBOOK_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-zinc-900/90 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-amber-500 hover:border-amber-500/50 hover:bg-zinc-800 transition-all duration-300 shadow-md"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Us"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366] hover:text-zinc-950 transition-all duration-300 font-sans text-xs font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(37,211,102,0.15)]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Column 3: Quick Navigation */}
          <div className="space-y-4">
            <h3 className="text-amber-500 text-xs font-black tracking-widest uppercase">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 font-sans text-xs font-bold uppercase tracking-wider text-zinc-300">
              <li>
                <Link href="/" className="hover:text-amber-400 transition-colors duration-200 block">
                  Home Arena
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-400 transition-colors duration-200 block">
                  About Facility
                </Link>
              </li>
              <li>
                <Link href="/classes" className="hover:text-amber-400 transition-colors duration-200 block">
                  Combat & Classes
                </Link>
              </li>
              <li>
                <Link href="/personal-training" className="hover:text-amber-400 transition-colors duration-200 block">
                  Personal Training
                </Link>
              </li>
              <li>
                <button
                  onClick={onOpenRules}
                  className="hover:text-amber-400 transition-colors duration-200 text-left uppercase cursor-pointer block"
                >
                  Club Rules
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Arena Hours */}
          <div className="space-y-4">
            <h3 className="text-amber-500 text-xs font-black tracking-widest uppercase">
              Arena Hours
            </h3>
            <div className="space-y-3 font-sans text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-white uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>Mon - Sat</span>
                </div>
                <p className="text-zinc-400 pl-5">06:00 AM - 11:00 PM</p>
              </div>
              
              <div className="space-y-1 pt-1">
                <div className="flex items-center gap-1.5 font-bold text-white uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>Sunday</span>
                </div>
                <p className="text-zinc-400 pl-5">10:00 AM - 06:00 PM</p>
              </div>
            </div>
          </div>

          {/* Column 5: Visit Arena */}
          <div className="space-y-4">
            <h3 className="text-amber-500 text-xs font-black tracking-widest uppercase">
              Visit Arena
            </h3>
            <div className="space-y-3 font-sans text-xs">
              <div className="flex items-start gap-2 text-zinc-400 leading-relaxed">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Packages Mall, Walton Road, Gulshan Colony, Lahore, Punjab</span>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a
                  href="tel:+923225133336"
                  className="font-bold text-white hover:text-amber-400 transition-colors"
                >
                  +92 322 5133336
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} Brave Gym (Home of Champions). All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-zinc-400 hover:text-amber-400 transition-colors uppercase font-bold text-xs cursor-pointer group"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
