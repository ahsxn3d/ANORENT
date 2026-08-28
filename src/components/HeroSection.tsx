import React from 'react';
import { Play, Sparkles, MapPin, ChevronRight } from 'lucide-react';
import { HERO_VIDEO_URL } from '../data/gymData';

interface HeroSectionProps {
  onBookTrial: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookTrial }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105 filter brightness-75 contrast-125"
          src={HERO_VIDEO_URL}
        />
        {/* Dark Radial & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/65 to-zinc-950" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(11,11,11,0.8)_100%)]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center flex flex-col items-center">
        
        {/* Lahore Location Glass Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/60 backdrop-blur-xl border border-white/10 mb-8 shadow-2xl">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
          </span>
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-zinc-200">
            PACKAGES MALL &bull; WALTON ROAD &bull; LAHORE
          </span>
        </div>

        {/* Hero Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase max-w-4xl leading-[0.95] mb-6 drop-shadow-2xl">
          TRAIN LIKE AN ATHLETE AT THE{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 drop-shadow-[0_0_35px_rgba(245,158,11,0.5)]">
            HOME OF CHAMPIONS
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-zinc-300 max-w-2xl font-normal mb-10 leading-relaxed drop-shadow">
          Brave is more than a gym. It's an elite performance hub designed for those who refuse to settle for average.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={onBookTrial}
            className="w-full sm:w-auto bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 text-zinc-950 font-black px-8 py-4 rounded-full text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_0_25px_rgba(245,158,11,0.4)] hover:shadow-[0_0_40px_rgba(245,158,11,0.6)] transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Book Free Trial Class</span>
            <ChevronRight className="w-4 h-4 stroke-[3]" />
          </button>

          <a
            href="#classes"
            className="w-full sm:w-auto bg-zinc-900/60 hover:bg-zinc-800/80 backdrop-blur-xl border border-white/10 hover:border-amber-400/40 text-zinc-200 font-bold px-8 py-4 rounded-full text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Explore Programs</span>
            <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
          </a>
        </div>

        {/* Feature Badges Grid */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl">
          {[
            { label: 'Pro Combat Ring', desc: 'MMA & Boxing' },
            { label: 'Hybrid Zone', desc: 'Strength & Conditioning' },
            { label: 'Elite Coaches', desc: 'National Champions' },
            { label: 'Open Facility', desc: 'State-of-the-art Gear' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-3 text-center hover:border-amber-400/30 transition-all duration-300"
            >
              <div className="text-xs font-black text-amber-400 uppercase tracking-wider">{item.label}</div>
              <div className="text-[10px] text-zinc-400 font-medium mt-0.5">{item.desc}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
