"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { ChevronRight, ChevronDown, Clock, Trophy, Zap, Shield, Flame, Target, ArrowUpRight } from 'lucide-react';
import { FAQS } from '@/data/gymData';
import { useBooking } from '@/components/BookingContext';
import { Hero } from '@/components/Hero';

// Seamless Gapless Infinite Marquee Strip
interface MarqueeStripProps {
  text: string;
  direction?: 'left' | 'right';
  angle?: number;
  className?: string;
}

const MarqueeStrip: React.FC<MarqueeStripProps> = ({ text, direction = "left", angle = 0, className = "" }) => {
  // Repeat text 8 times to ensure zero gaps on any screen width
  const items = Array(8).fill(text);

  return (
    <div 
      className={`relative w-[140vw] -left-[20vw] py-3.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-black font-black uppercase tracking-widest text-xs sm:text-sm select-none pointer-events-none overflow-hidden shadow-[0_4px_25px_rgba(245,158,11,0.25)] border-y border-amber-300/40 will-change-transform transform-gpu ${className}`}
      style={angle !== 0 ? { transform: `rotate(${angle}deg)` } : undefined}
    >
      <div className={`flex w-max will-change-transform ${direction === "left" ? "animate-marquee-left" : "animate-marquee-right"}`}>
        {items.map((str, idx) => (
          <span key={idx} className="mx-4 whitespace-nowrap flex items-center gap-4">
            <span>{str}</span> <span className="text-zinc-950 font-black">•</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default function Home() {
  const { openBooking } = useBooking();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const homeClasses = [
    {
      id: 'muay-thai',
      title: 'Muay Thai (Art of 8 Limbs)',
      category: 'Combat Sport',
      tagline: 'Master Striking',
      intensity: 'High Intensity',
      schedule: 'Mon / Wed / Fri • 07:00 PM',
      description: 'Master devastating elbows, knees, heavy kicks, and clinch control under national muay thai champions.',
      image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=85&w=1200&auto=format&fit=crop',
    },
    {
      id: 'mma',
      title: 'MMA (Mixed Martial Arts)',
      category: 'Combat Sport',
      tagline: 'Octagon Fighting',
      intensity: 'Pro Level',
      schedule: 'Tue / Thu / Sat • 08:00 PM',
      description: 'Complete integration of striking, wrestling, submission grappling, and wall control in our pro cage.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=85&w=1200&auto=format&fit=crop',
    },
    {
      id: 'boxing',
      title: 'Boxing Class',
      category: 'Combat Sport',
      tagline: 'Sweet Science',
      intensity: 'High Cardio',
      schedule: 'Daily • 06:00 PM',
      description: 'Precision footwork, defense slips, heavy bag power drills, and technical counter-striking combinations.',
      image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?q=85&w=1200&auto=format&fit=crop',
    },
    {
      id: 'strength',
      title: 'Strength & Conditioning',
      category: 'Performance',
      tagline: 'Hybrid Athlete',
      intensity: 'Heavy Load',
      schedule: 'Mon - Sat • All Day',
      description: 'Olympic barbell powerlifting, calibrated plates, turf sled pushes, and metabolic conditioning.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=85&w=1200&auto=format&fit=crop',
    },
    {
      id: 'fat-loss',
      title: 'Fat Loss & HIIT Circuit',
      category: 'Fitness',
      tagline: 'Extreme Calorie Burn',
      intensity: 'High Energy',
      schedule: 'Mon - Sat • 08:00 AM & 06:30 PM',
      description: 'High-energy metabolic circuit training with battle ropes, kettlebells, rowers, and core shredding.',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=85&w=1200&auto=format&fit=crop',
    },
    {
      id: 'open-gym',
      title: 'Open Gym & Heavy Bags',
      category: 'Specialized',
      tagline: 'Full Access',
      intensity: 'Self-Paced',
      schedule: '06:00 AM - 11:00 PM',
      description: 'State-of-the-art heavy bags, speed bags, turf sleds, dumbbells up to 50kg, and recovery zone.',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=85&w=1200&auto=format&fit=crop',
    },
  ];

  const gymHighlights = [
    { title: 'Pro Combat Ring', desc: 'Full size competition ring & octagon cage space.', icon: Shield },
    { title: 'Elite Coaches', desc: 'National champions & certified athletic specialists.', icon: Trophy },
    { title: 'Modern Turf & Racks', desc: 'Sleds, Olympic bars, dumbbells up to 50kg.', icon: Flame },
    { title: 'Bespoke Protocols', desc: 'Targeted fat loss & athletic fight preparation.', icon: Target },
  ];

  return (
    <div className="space-y-16 md:space-y-24 pb-20 overflow-hidden">
      {/* 1. HERO SECTION */}
      <Hero />

      {/* 2. 4 FEATURE CARDS FRAMED BY STRAIGHT YELLOW MARQUEE STRIPS (ABOVE & UNDER) */}
      <section className="relative overflow-hidden bg-transparent py-10 md:py-16 space-y-10 md:space-y-14">
        {/* Ribbon 1: Positioned ABOVE the 4 cards with a specific gap (Straight) */}
        <div className="relative w-full overflow-hidden pointer-events-none z-0 py-2">
          <MarqueeStrip
            angle={0}
            direction="left"
            text="600+ TRANSFORMATION DAYS • PRO COMBAT ARENA • PACKAGES MALL LAHORE • 300+ ACTIVE MEMBERS • 10+ CERTIFIED COACHES"
          />
        </div>

        {/* Foreground 4 Cards Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {gymHighlights.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-zinc-900/80 border border-white/10 rounded-2xl p-6 md:p-7 backdrop-blur-xl hover:border-amber-500/50 hover:bg-zinc-900 transition-all duration-300 group shadow-2xl"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mb-4 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-all duration-300 shadow-sm">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-white font-black text-lg sm:text-xl uppercase tracking-tight mb-2">
                    {card.title}
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-normal">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ribbon 2: Positioned UNDER the 4 cards with a specific gap (Straight) */}
        <div className="relative w-full overflow-hidden pointer-events-none z-0 py-2">
          <MarqueeStrip
            angle={0}
            direction="right"
            text="PACKAGES MALL LAHORE • 10+ CERTIFIED COACHES • 300+ ACTIVE MEMBERS • PRO COMBAT ARENA • 600+ TRANSFORMATION DAYS"
          />
        </div>
      </section>

      {/* 3. SELECT YOUR PROGRAM - BENTO GRID */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-3">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span className="font-sans uppercase text-xs md:text-sm tracking-[0.3em] font-bold text-amber-500">World-Class Disciplines</span>
            </div>
            <h2 className="font-display font-black uppercase text-5xl sm:text-6xl md:text-7xl tracking-tighter leading-[0.9] text-white">
              SELECT YOUR PROGRAM
            </h2>
            <p className="font-sans text-base md:text-lg text-zinc-400 mt-2 max-w-xl leading-relaxed">
              From championship combat ring sparring to heavy powerlifting and fat loss conditioning.
            </p>
          </div>
          <Link
            href="/classes"
            className="inline-flex items-center gap-2 text-amber-500 font-sans font-bold text-xs uppercase tracking-widest hover:text-amber-400 transition-colors"
          >
            <span>View All Programs</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {homeClasses.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              onClick={() => openBooking(item.title)}
              className="group relative z-10 overflow-hidden rounded-3xl bg-zinc-900 border border-amber-500/30 md:bg-zinc-950/85 md:backdrop-blur-xl md:border-white/15 md:hover:border-amber-500/80 transition-all duration-300 hover:scale-[1.01] shadow-md md:shadow-2xl cursor-pointer flex flex-col justify-between h-[400px] sm:h-[420px] p-6 col-span-1"
            >
              <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-95 contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0f] via-[#0a0b0f]/60 to-transparent" />
              </div>

              <div className="relative z-10 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full font-sans text-[10px] font-black uppercase tracking-[0.2em] bg-amber-500 text-zinc-950 shadow-md">
                  {item.tagline}
                </span>
                <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-white bg-zinc-950/90 px-3 py-1 rounded-full border border-amber-500/30 md:border-white/20">
                  {item.intensity}
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-6">
                <div className="flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-wider text-amber-500 mb-1.5 drop-shadow">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{item.schedule}</span>
                </div>

                <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight leading-none group-hover:text-amber-400 transition-colors drop-shadow-md">
                  {item.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-zinc-300 line-clamp-2 mt-2 leading-relaxed font-normal">
                  {item.description}
                </p>

                <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between">
                  <span className="font-sans text-xs font-black uppercase text-amber-400 md:text-amber-500 md:group-hover:text-amber-300 tracking-widest flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                    <span>Book Free Trial</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[3] text-amber-400 md:text-amber-500" />
                  </span>
                  <span className="font-sans text-[10px] font-bold text-zinc-300 uppercase tracking-widest bg-white/10 px-2 py-0.5 rounded">
                    Pro Coach Led
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-3">
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
            <span className="font-sans uppercase text-xs md:text-sm tracking-[0.3em] font-bold text-amber-500">Got Questions?</span>
          </div>
          <h2 className="font-display font-black uppercase text-5xl sm:text-6xl md:text-7xl tracking-tighter leading-[0.9] text-white">
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </motion.div>

        <div className="space-y-4">
          {FAQS.slice(0, 4).map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-zinc-900 border border-white/5 md:bg-zinc-900/60 md:backdrop-blur-xl md:border-white/10 rounded-3xl overflow-hidden transition-all duration-300 hover:border-amber-500/40 shadow-sm md:shadow-md"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-display font-black text-lg sm:text-xl text-white uppercase tracking-tight hover:text-amber-400 transition-colors cursor-pointer border-none outline-none bg-transparent"
                >
                  <span>{faq.question}</span>
                  <div className={`p-2 rounded-full bg-zinc-800 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-amber-500 bg-amber-500/10' : 'text-zinc-400'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 font-sans text-sm text-zinc-400 leading-relaxed border-t border-white/5 font-normal">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
