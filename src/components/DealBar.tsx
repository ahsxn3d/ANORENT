import React, { useState, useEffect } from 'react';
import { Flame, ArrowRight, Zap } from 'lucide-react';

export const DealBar: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 3, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => String(num).padStart(2, '0');

  return (
    <div className="relative w-full bg-[#08090d] border-b border-amber-500/20 py-2 md:py-2 px-4 z-50 shadow-[0_4px_25px_rgba(0,0,0,0.6)] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-amber-400/15 to-orange-500/10 pointer-events-none" />

      {/* MOBILE ONLY (< md): Clean single centered line for Free Trial offer */}
      <div className="flex md:hidden items-center justify-center text-center w-full relative z-10">
        <a
          href="https://wa.me/923225133336?text=Hi%20Brave%20Gym!%20I%20want%20to%20claim%20my%20Free%20Trial%20Class."
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans font-black text-[11px] uppercase tracking-wider text-amber-400 hover:text-amber-300 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
        >
          <span className="animate-pulse">🔥</span>
          <span>FREE TRIAL PASS &bull; LIMITED SPOTS TODAY</span>
          <ArrowRight className="w-3 h-3 text-amber-500 shrink-0" />
        </a>
      </div>

      {/* DESKTOP ONLY (md:flex): Full countdown timer & free trial CTA */}
      <div className="hidden md:flex max-w-7xl mx-auto items-center justify-between relative z-10">
        {/* Deal Tag Badge & Text */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1 bg-gradient-to-r from-amber-500 to-amber-400 text-zinc-950 px-3 py-0.5 rounded-full font-sans font-black text-[10px] uppercase tracking-[0.2em] shadow-[0_0_15px_rgba(245,158,11,0.5)] shrink-0">
            <Flame className="w-3.5 h-3.5 fill-zinc-950 animate-bounce" />
            <span>FREE TRIAL</span>
          </div>
          <span className="text-white font-display font-black text-sm tracking-wide uppercase drop-shadow">
            100% COMPLIMENTARY TRIAL SESSION <span className="text-amber-400 font-sans text-xs tracking-wider">&bull; PACKAGES MALL ARENA</span> &gt;
          </span>
        </div>

        {/* Dynamic Countdown Capsules for remaining time on free trial pass */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-mono font-bold text-xs text-amber-400 bg-zinc-950/90 px-3 py-1 rounded-xl border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
            <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span className="text-[10px] text-zinc-400 uppercase font-sans tracking-wider mr-1">Expires:</span>
            <span className="bg-zinc-900 px-1.5 py-0.5 rounded text-white border border-white/10">{formatNumber(timeLeft.hours)}h</span>
            <span className="text-amber-500/60">:</span>
            <span className="bg-zinc-900 px-1.5 py-0.5 rounded text-white border border-white/10">{formatNumber(timeLeft.minutes)}m</span>
            <span className="text-amber-500/60">:</span>
            <span className="bg-zinc-900 px-1.5 py-0.5 rounded text-amber-400 border border-amber-500/30">{formatNumber(timeLeft.seconds)}s</span>
          </div>

          {/* High-Converting Golden CTA */}
          <a
            href="https://wa.me/923225133336?text=Hi%20Brave%20Gym!%20I%20want%20to%20claim%20my%20Free%20Trial%20Class."
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-zinc-950 font-sans font-black rounded-full text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(245,158,11,0.5)] hover:shadow-[0_0_30px_rgba(245,158,11,0.8)] transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-1 shrink-0"
          >
            <span>Claim Free Pass</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
          </a>
        </div>
      </div>
    </div>
  );
};
