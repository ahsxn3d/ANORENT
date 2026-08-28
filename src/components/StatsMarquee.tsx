import React from 'react';
import { Dumbbell, ShieldAlert, Award, MapPin, Flame, CheckCircle2 } from 'lucide-react';

export const StatsMarquee: React.FC = () => {
  const marqueeItems = [
    '500+ ATHLETES TRAINED',
    '3 CHAMPIONSHIP RINGS',
    'HYBRID ATHLETE PERFORMANCE',
    'MMA & COMBAT ZONE',
    'OPEN GYM & HEAVY BAGS',
    'NO EXCUSES ONLY RESULTS',
    'PACKAGES MALL LAHORE',
  ];

  return (
    <section id="about" className="py-16 relative overflow-hidden bg-zinc-950">
      {/* Ticker / Marquee Banner */}
      <div className="w-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 py-4 transform -rotate-1 border-y border-amber-300/30 overflow-hidden shadow-[0_0_30px_rgba(245,158,11,0.2)]">
        <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite] items-center gap-8">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center gap-8 text-zinc-950 font-black text-sm uppercase tracking-widest shrink-0">
              <span>{item}</span>
              <span className="text-zinc-950/40">&bull;</span>
            </div>
          ))}
        </div>
      </div>

      {/* About Brave Gym Section */}
      <div className="max-w-6xl mx-auto px-4 mt-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Flame className="w-4 h-4" />
            <span>The Brave Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            FORGE YOUR BODY & MIND IN LAHORE&apos;S MOST INTENSE FACILITY
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-4 leading-relaxed">
            At Brave Gym, we don&apos;t build casual gymgoers. We build hybrid athletes, combat fighters, and disciplined champions with unmatched facility standard and expert national coaches.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: ShieldAlert,
              title: 'Elite Combat Ring',
              desc: 'Dedicated octagons, heavy bags, speed bags, and sparring grounds for MMA, Boxing, and Muay Thai.',
              highlight: 'Full Fight Arena',
            },
            {
              icon: Dumbbell,
              title: 'Hybrid Athlete Hub',
              desc: 'Olympic barbells, custom power racks, sled tracks, and plyometric equipment engineered for power.',
              highlight: 'Pro Performance Gear',
            },
            {
              icon: Award,
              title: 'Champion Mentality',
              desc: 'Train under elite certified coaches with active national championship credentials and fight experience.',
              highlight: 'Certified Master Trainers',
            },
            {
              icon: MapPin,
              title: 'Prime Location',
              desc: 'Located right next to Packages Mall, Walton Road, Lahore. Convenient access with full parking.',
              highlight: 'Packages Mall, Walton Rd',
            },
          ].map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <div
                key={idx}
                className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 hover:border-amber-400/30 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-zinc-950 transition-all duration-300">
                    <IconComponent className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <h3 className="text-lg font-extrabold text-white uppercase tracking-wide mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                    {card.desc}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-400 uppercase tracking-wider pt-4 border-t border-white/5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{card.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
