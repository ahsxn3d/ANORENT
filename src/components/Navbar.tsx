"use client";
import React, { useState, useRef } from 'react';
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Swords, Zap, Flame, ArrowRight } from 'lucide-react';
import { BraveLogo } from './BraveLogo';
import { ButterButton } from './ButterButton';

interface NavbarProps {
  isScrolled?: boolean;
  onBookTrial: (selectedClass?: string) => void;
  onOpenRules: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isScrolled = false, onBookTrial, onOpenRules }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isClassesOpen, setIsClassesOpen] = useState(false);
  const [isMobileClassesExpanded, setIsMobileClassesExpanded] = useState(false);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const pathname = usePathname();
  const router = useRouter();

  const handleMouseEnterClasses = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsClassesOpen(true);
  };

  const handleMouseLeaveClasses = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsClassesOpen(false);
    }, 150);
  };

  const classCategories = [
    {
      id: 'combat',
      title: 'Combat Sports',
      subtitle: 'Muay Thai, MMA, Boxing & Sparring Ring',
      icon: Swords,
      badge: 'Championship Ring',
    },
    {
      id: 'performance',
      title: 'Hybrid & Performance',
      subtitle: 'Olympic Weights, Sprint Turf & Sleds',
      icon: Zap,
      badge: 'Athlete Level',
    },
    {
      id: 'fitness',
      title: 'Fitness & Youth',
      subtitle: 'Metabolic HIIT, Fat Loss & Kids MMA',
      icon: Flame,
      badge: 'All Levels',
    },
  ];

  return (
    <header
      className={`w-full transition-all duration-300 ease-in-out ${
        isScrolled
          ? 'py-2 sm:py-2.5 bg-[#0a0b0f] md:bg-[#0a0b0f]/85 md:backdrop-blur-2xl border-b border-white/10 shadow-md md:shadow-[0_12px_40px_rgba(0,0,0,0.8)]'
          : 'py-3 sm:py-4 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center w-full px-3.5 sm:px-6 md:px-8">
        
        {/* Strict Left: Recreated Official Brave Gym Logo */}
        <Link href="/" className="flex items-center group shrink-0 py-1">
          <BraveLogo size="sm" showSubtitle={true} className="group-hover:scale-105 transition-transform duration-300" />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex gap-6 lg:gap-8 font-sans text-xs lg:text-sm font-bold text-zinc-300 items-center uppercase tracking-widest">
          <Link href="/"
            className={`hover:text-amber-400 transition-colors drop-shadow py-2 ${
              pathname === '/' ? 'text-amber-500 font-extrabold drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]' : ''
            }`}
          >
            HOME
          </Link>

          <Link href="/about"
            className={`hover:text-amber-400 transition-colors drop-shadow py-2 ${
              pathname === '/about' ? 'text-amber-500 font-extrabold drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]' : ''
            }`}
          >
            ABOUT
          </Link>

          {/* CLASSES INTERACTIVE HOVER DROPDOWN */}
          <div
            className="relative py-2"
            onMouseEnter={handleMouseEnterClasses}
            onMouseLeave={handleMouseLeaveClasses}
          >
            <Link href="/classes"
              className={`flex items-center gap-1.5 hover:text-amber-400 transition-colors drop-shadow py-1 cursor-pointer ${
                pathname === '/classes' ? 'text-amber-500 font-extrabold drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]' : ''
              }`}
            >
              <span>CLASSES</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isClassesOpen ? 'rotate-180 text-amber-500' : 'text-zinc-400'}`} />
            </Link>

            {/* Hover bridge */}
            <div className="absolute top-full left-0 w-full h-3" />

            {/* Dropdown Panel */}
            <div
              className={`absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 w-80 sm:w-96 bg-[#0c0d14]/95 backdrop-blur-2xl border border-amber-500/30 rounded-3xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-all duration-300 origin-top z-50 ${
                isClassesOpen
                  ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto visible'
                  : 'opacity-0 scale-95 -translate-y-2 pointer-events-none invisible'
              }`}
            >
              <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 mb-2">
                <span className="font-sans text-[10px] font-bold text-amber-500 uppercase tracking-[0.25em]">
                  Discipline Categories
                </span>
                <Link href="/classes"
                  onClick={() => setIsClassesOpen(false)}
                  className="font-sans text-[10px] text-zinc-400 hover:text-white uppercase tracking-wider flex items-center gap-1"
                >
                  <span>All (8)</span>
                  <ArrowRight className="w-3 h-3 text-amber-500" />
                </Link>
              </div>

              <div className="space-y-1.5">
                {classCategories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setIsClassesOpen(false);
                        router.push(`/classes?category=${cat.id}`);
                      }}
                      className="w-full text-left p-3 rounded-2xl bg-zinc-950/60 hover:bg-amber-500/10 border border-white/5 hover:border-amber-500/40 transition-all duration-200 group flex items-start gap-3 cursor-pointer"
                    >
                      <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-colors shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-display font-black text-sm text-white uppercase tracking-tight group-hover:text-amber-400 transition-colors">
                            {cat.title}
                          </span>
                          <span className="font-sans text-[9px] font-bold uppercase tracking-wider text-amber-500/80 bg-amber-500/10 px-2 py-0.5 rounded">
                            {cat.badge}
                          </span>
                        </div>
                        <p className="font-sans text-[11px] text-zinc-400 normal-case line-clamp-1 mt-0.5">
                          {cat.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 pt-2.5 border-t border-white/10">
                <Link href="/classes"
                  onClick={() => setIsClassesOpen(false)}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-yellow-300 text-zinc-950 font-sans font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <span>Explore Full Schedule & Rings</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <Link href="/personal-training"
            className={`hover:text-amber-400 transition-colors drop-shadow py-2 ${
              pathname === '/personal-training' ? 'text-amber-500 font-extrabold drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]' : ''
            }`}
          >
            PERSONAL TRAINING
          </Link>

          <Link href="/contact"
            className={`hover:text-amber-400 transition-colors drop-shadow py-2 ${
              pathname === '/contact' ? 'text-amber-500 font-extrabold drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]' : ''
            }`}
          >
            CONTACT
          </Link>

          <Link
            href="/club-rules"
            className={`hover:text-amber-400 transition-colors uppercase font-bold text-xs lg:text-sm drop-shadow tracking-widest py-2 ${
              pathname === '/club-rules' ? 'text-amber-500 font-extrabold drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]' : 'text-zinc-300'
            }`}
          >
            CLUB RULES
          </Link>
        </nav>

        {/* Strict Right: Desktop WipeButton & Unique Cyber Athletic Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop Wipe CTA */}
          <div className="hidden md:block">
            <ButterButton
              variant="amber"
              size="sm"
              onClick={() => onBookTrial()}
              className="px-6 py-2.5 lg:px-7 lg:py-2.5 text-xs"
            >
              BOOK FREE TRIAL
            </ButterButton>
          </div>

          {/* UNIQUE ATHLETIC CYBERPUNK HAMBURGER ICON */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="group p-2 text-white hover:text-amber-400 bg-transparent border-none outline-none cursor-pointer flex md:hidden items-center justify-center relative w-10 h-10 transition-colors"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between items-end relative">
              {/* Top strike bar with gold accent */}
              <span
                className={`h-[2.5px] rounded-full transition-all duration-300 bg-gradient-to-r from-white to-amber-400 ${
                  isMobileMenuOpen
                    ? 'w-6 rotate-45 translate-y-[9px] bg-amber-400'
                    : 'w-6 group-hover:w-5'
                }`}
              />
              {/* Middle dynamic speed bar (staggered) */}
              <span
                className={`h-[2.5px] rounded-full transition-all duration-300 bg-amber-500 ${
                  isMobileMenuOpen
                    ? 'w-0 opacity-0'
                    : 'w-4 group-hover:w-6'
                }`}
              />
              {/* Bottom strike bar */}
              <span
                className={`h-[2.5px] rounded-full transition-all duration-300 bg-gradient-to-r from-white to-amber-400 ${
                  isMobileMenuOpen
                    ? 'w-6 -rotate-45 -translate-y-[9px] bg-amber-400'
                    : 'w-5 group-hover:w-4'
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-2 mx-3 p-5 rounded-3xl bg-[#0c0d14] border border-amber-500/30 shadow-2xl flex flex-col gap-3 font-sans font-bold uppercase tracking-widest text-xs animate-fade-in">
          <Link href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-zinc-200 hover:text-amber-400 py-2 border-b border-white/5"
          >
            HOME
          </Link>
          
          <Link href="/about"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-zinc-200 hover:text-amber-400 py-2 border-b border-white/5"
          >
            ABOUT
          </Link>
          
          {/* Mobile Classes Accordion */}
          <div className="border-b border-white/5 py-2">
            <div className="flex items-center justify-between">
              <Link href="/classes"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-zinc-200 hover:text-amber-400"
              >
                CLASSES
              </Link>
              <button
                onClick={() => setIsMobileClassesExpanded(!isMobileClassesExpanded)}
                className="p-1 text-amber-500"
              >
                <ChevronDown className={`w-4 h-4 transition-transform ${isMobileClassesExpanded ? 'rotate-180' : ''}`} />
              </button>
            </div>
            
            {isMobileClassesExpanded && (
              <div className="mt-2.5 pl-3 space-y-2 border-l border-amber-500/30 text-[11px] font-semibold">
                <Link href="/classes?category=combat"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-zinc-400 hover:text-amber-400 py-1"
                >
                  🥊 Combat Sports (Muay Thai / MMA / Boxing)
                </Link>
                <Link href="/classes?category=performance"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-zinc-400 hover:text-amber-400 py-1"
                >
                  ⚡ Hybrid & Performance Turf
                </Link>
                <Link href="/classes?category=fitness"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-zinc-400 hover:text-amber-400 py-1"
                >
                  🔥 Fat Loss & Kids Martial Arts
                </Link>
                <Link href="/classes"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-amber-500 font-bold py-1"
                >
                  &rarr; View All Programs & Schedule
                </Link>
              </div>
            )}
          </div>

          <Link href="/personal-training"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-zinc-200 hover:text-amber-400 py-2 border-b border-white/5"
          >
            PERSONAL TRAINING
          </Link>
          
          <Link href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-zinc-200 hover:text-amber-400 py-2 border-b border-white/5"
          >
            CONTACT
          </Link>
          
          <Link
            href="/club-rules"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-left text-zinc-200 hover:text-amber-400 py-2 cursor-pointer uppercase tracking-widest border-b border-white/5"
          >
            CLUB RULES
          </Link>

          {/* Mobile Booking CTA Button */}
          <div className="pt-2">
            <ButterButton
              variant="amber"
              size="md"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onBookTrial();
              }}
              className="w-full py-3.5 text-xs text-center"
            >
              BOOK FREE TRIAL
            </ButterButton>
          </div>
        </div>
      )}
    </header>
  );
};
