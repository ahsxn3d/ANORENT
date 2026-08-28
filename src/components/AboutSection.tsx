import React from 'react';
import { ShieldCheck, Building2, Dumbbell, Swords, Sparkles, Users, Award, Calendar } from 'lucide-react';
import { GYM_INFO, FEATURE_PILLARS, KEY_STATS } from '../data/gymData';

export const AboutSection: React.FC = () => {
  const pillarIcons: Record<string, React.ElementType> = {
    ShieldCheck,
    Building2,
    Dumbbell,
    Swords,
  };

  const statIcons = [Users, Award, Calendar];

  return (
    <section id="about" className="py-24 bg-zinc-950 relative overflow-hidden border-t border-white/5">
      {/* Background Accent glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
            {GYM_INFO.aboutTitle}
          </h2>
          <p className="text-lg sm:text-xl font-semibold text-amber-400 uppercase tracking-wide">
            {GYM_INFO.aboutSubtitle}
          </p>
        </div>

        {/* Core Description Card */}
        <div className="bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-12 mb-16 shadow-2xl relative overflow-hidden group hover:border-amber-400/40 transition-all duration-300">
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-amber-500/20 transition-colors" />
          
          <div className="relative z-10 max-w-4xl mx-auto text-center sm:text-left flex flex-col sm:flex-row items-center gap-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shrink-0 shadow-[0_0_30px_rgba(245,158,11,0.3)]">
              <span className="font-black text-zinc-950 text-3xl">BG</span>
            </div>
            <div>
              <p className="text-zinc-200 text-base sm:text-lg md:text-xl leading-relaxed font-normal italic">
                &ldquo;{GYM_INFO.coreDescription}&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>Packages Mall, Lahore • Functional Movement & Combat Hub</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Feature Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {FEATURE_PILLARS.map((pillar, idx) => {
            const IconComponent = pillarIcons[pillar.icon] || ShieldCheck;
            return (
              <div
                key={idx}
                className="bg-zinc-900/50 backdrop-blur-md border border-white/5 hover:border-amber-400/40 rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-1 group hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-white/10 flex items-center justify-center text-amber-400 group-hover:bg-amber-400 group-hover:text-zinc-950 transition-colors mb-5 shadow-inner">
                  <IconComponent className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-lg font-black text-white uppercase tracking-wider mb-2 group-hover:text-amber-400 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Key Stats Counter */}
        <div className="bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-zinc-900 border border-amber-400/20 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            {KEY_STATS.map((stat, index) => {
              const StatIcon = statIcons[index] || Users;
              return (
                <div key={index} className="pt-6 md:pt-0 md:px-6 first:pt-0">
                  <div className="inline-flex p-3 rounded-2xl bg-amber-400/10 text-amber-400 mb-3 border border-amber-400/20">
                    <StatIcon className="w-6 h-6" />
                  </div>
                  <div className="text-4xl sm:text-6xl font-black text-white tracking-tight font-mono drop-shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                    <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">
                      {stat.value}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-zinc-300 uppercase tracking-widest mt-2">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
