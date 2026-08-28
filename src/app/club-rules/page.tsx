"use client";

import React from 'react';
import { motion } from 'motion/react';
import { Shield, ShieldAlert, Sparkles, HeartHandshake, Clock, Footprints, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { CLUB_RULES } from '@/data/gymData';
import { useBooking } from '@/components/BookingContext';
import { ButterButton } from '@/components/ButterButton';

export default function ClubRulesPage() {
  const { openBooking } = useBooking();

  const ruleIcons = [
    HeartHandshake, // Ego Left At The Door
    Shield,          // Proper Combat Gear
    Sparkles,        // Sanitisation & Re-racking
    Footprints,      // Mat Hygiene & Footwear
    Clock,           // Punctuality
    ShieldAlert,     // Support & Championship Mindset
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:px-8 md:py-24 pt-12 pb-24 space-y-16">
      
      {/* 1. HERO HEADER */}
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-2"
        >
          <Shield className="w-3.5 h-3.5 text-amber-500" />
          <span className="font-sans uppercase text-xs md:text-sm tracking-[0.3em] font-bold text-amber-500">
            Facility Conduct & Ethics
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-black uppercase text-5xl sm:text-7xl md:text-8xl tracking-tighter leading-[0.85] text-white"
        >
          THE ATHLETIC CODE OF{' '}
          <span className="text-amber-500 drop-shadow-[0_0_35px_rgba(245,158,11,0.5)]">
            BRAVE GYM
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-sans text-base md:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-normal"
        >
          A sanctuary of discipline, humility, and uncompromising standards at Packages Mall, Lahore.
        </motion.p>
      </div>

      {/* 2. 6 CLUB RULES BENTO GRID */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {CLUB_RULES.map((rule, idx) => {
          const IconComp = ruleIcons[idx % ruleIcons.length] || Shield;
          return (
            <motion.div
              key={rule.id || idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-zinc-900 border border-white/5 md:bg-zinc-900/60 md:backdrop-blur-xl md:border-white/10 rounded-3xl p-6 sm:p-8 hover:border-amber-500/40 hover:bg-zinc-900/90 transition-all duration-300 group shadow-md md:shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-all duration-300 shadow-sm">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full font-sans text-[10px] font-black uppercase tracking-[0.2em] bg-white/5 border border-white/10 text-zinc-400 group-hover:text-amber-400 group-hover:border-amber-500/30 transition-colors">
                    Rule 0{idx + 1} • {rule.category}
                  </span>
                </div>

                <h2 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-3 group-hover:text-amber-400 transition-colors">
                  {rule.title}
                </h2>

                <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                  {rule.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-zinc-500 text-xs font-sans font-semibold">
                <CheckCircle2 className="w-4 h-4 text-amber-500/70 shrink-0" />
                <span>Zero Tolerance Policy</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 3. BOTTOM CTA CARD */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-amber-500/15 via-zinc-900/90 to-amber-500/10 border border-amber-500/30 p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl space-y-6"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 font-sans text-xs font-black uppercase tracking-widest">
          Join The Culture
        </div>

        <h3 className="font-display font-black uppercase text-3xl sm:text-5xl text-white tracking-tight leading-tight">
          READY TO TRAIN UNDER THE CODE?
        </h3>

        <p className="font-sans text-sm sm:text-base text-zinc-300 max-w-xl mx-auto leading-relaxed">
          Experience world-class combat training and strength conditioning in an environment dedicated to progress, mutual respect, and elite work ethic.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <ButterButton
            variant="amber"
            size="lg"
            icon={<ArrowUpRight className="w-5 h-5 stroke-[3]" />}
            onClick={() => openBooking('Club Rules Agreement Pass')}
          >
            CLAIM YOUR FREE TRIAL PASS
          </ButterButton>
        </div>
      </motion.div>

    </div>
  );
}
