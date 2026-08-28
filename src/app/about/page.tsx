"use client";

import React from 'react';
import { Shield, Award, Dumbbell, Users, MapPin, Flame, CheckCircle2, Zap } from 'lucide-react';
import { GYM_INFO } from '@/data/gymData';
import { useBooking } from '@/components/BookingContext';
import { ButterButton } from '@/components/ButterButton';
import { KineticText } from '@/components/KineticText';

export default function AboutPage() {
  const { openBooking } = useBooking();

  const featureCards = [
    {
      icon: Award,
      title: 'National Champion Coaches',
      desc: 'Our staff consists of active national titleholders, professional fighters, and certified strength coaches who live and breathe combat sports performance.',
      tag: 'Certified Masters',
    },
    {
      icon: Shield,
      title: 'Pro Combat Arena',
      desc: 'Dedicated combat ring ground, professional heavy bags, speed bags, floor pads, and sparring protection engineered for real ring readiness.',
      tag: 'Combat Zone',
    },
    {
      icon: Dumbbell,
      title: 'Hybrid Equipment System',
      desc: 'Olympic lifting platforms, calibrated steel plates, heavy power racks, turf sled lanes, and plyometric boxes for high-output conditioning.',
      tag: 'Pro Heavy Gear',
    },
    {
      icon: Users,
      title: 'Uncompromising Culture',
      desc: 'Zero ego, zero shortcuts. A disciplined community of high performers who lift each other up and push boundaries every single day.',
      tag: 'No Ego Zone',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 pt-12 pb-20 space-y-20">
      <div className="text-center max-w-4xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-2">
          <Flame className="w-3.5 h-3.5 text-amber-500" />
          <span className="font-sans uppercase text-xs md:text-sm tracking-[0.3em] font-bold text-amber-500">The Brave Ethos</span>
        </div>

        <h1 className="font-display font-black uppercase text-6xl sm:text-7xl md:text-8xl tracking-tighter leading-[0.85] text-white">
          A PURPOSE BUILT{' '}
          <span className="text-amber-500 drop-shadow-[0_0_30px_rgba(245,158,11,0.5)]">
            TRAINING SPACE
          </span>
        </h1>

        <p className="font-sans text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto font-normal">
          We built Brave Gym to bridge the gap between casual fitness centers and elite athletic performance hubs right here at Packages Mall, Lahore.
        </p>
      </div>

      <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="font-sans text-xs md:text-sm uppercase tracking-[0.3em] font-bold text-amber-500 block">
              From Bodybuilding to Functional Combat
            </span>

            <h2 className="font-display font-black uppercase text-3xl sm:text-5xl tracking-tight leading-[0.9] text-white">
              WHY WE REJECT CASUAL FITNESS TEMPLATES
            </h2>

            <div className="font-sans text-sm text-zinc-400 leading-relaxed font-normal min-h-[4rem] mb-4">
              <KineticText 
                text="Standard commercial gyms are full of mirrored walls and isolated machine lifts that fail to develop true athletic speed, cardiovascular capacity, or combat resilience."
                highlightWords={['athletic', 'speed', 'cardiovascular', 'capacity', 'combat', 'resilience']}
                highlightVariant="cyan"
              />
            </div>

            <div className="font-sans text-sm text-zinc-400 leading-relaxed font-normal min-h-[5rem]">
              <KineticText 
                text="At Brave Gym, every square foot is optimized for athletic output. Whether you are stepping into our octagons for Muay Thai sparring, conditioning your body for fat loss, or lifting heavy iron on the power racks, you are coached with the precision of a professional fighter."
                highlightWords={['optimized', 'athletic', 'output', 'Muay', 'Thai', 'sparring', 'conditioning', 'precision', 'professional', 'fighter']}
                highlightVariant="amber"
              />
            </div>

            <div className="pt-2 flex items-center gap-3">
              <ButterButton
                variant="amber"
                size="md"
                onClick={() => openBooking()}
              >
                Experience Brave Gym
              </ButterButton>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop"
              alt="Brave Gym Training Floor"
              className="w-full h-80 sm:h-96 object-cover filter brightness-90 contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center justify-between">
              <div>
                <div className="font-display font-black text-sm text-white uppercase tracking-wider">Packages Mall Hub</div>
                <div className="font-sans text-xs text-zinc-400">Walton Road, Gulshan Colony, Lahore</div>
              </div>
              <div className="w-8 h-8 rounded-full bg-amber-500 text-zinc-950 flex items-center justify-center font-black">
                <MapPin className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-3">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span className="font-sans uppercase text-xs md:text-sm tracking-[0.3em] font-bold text-amber-500">Core Foundations</span>
          </div>
          <h2 className="font-display font-black uppercase text-4xl sm:text-6xl tracking-tighter leading-[0.9] text-white">
            THE PILLARS OF BRAVE ATHLETICISM
          </h2>
          <p className="font-sans text-zinc-400 text-sm mt-2">
            Built on four unshakeable foundations of athletic mastery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureCards.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <div
                key={idx}
                className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 hover:border-amber-500/40 rounded-3xl p-6 transition-all duration-300 hover:scale-[1.01] flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mb-6 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-all duration-300">
                    <IconComponent className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <h3 className="font-display font-black text-xl text-white uppercase tracking-tight mb-2">
                    {card.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6 font-normal">
                    {card.desc}
                  </p>
                </div>

                <div className="flex items-center gap-2 font-sans text-xs font-bold text-amber-500 uppercase tracking-widest pt-4 border-t border-white/5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{card.tag}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
