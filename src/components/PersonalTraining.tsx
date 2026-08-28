import React from 'react';
import { CheckCircle2, ArrowRight, Target, Shield, Users, Award, MapPin, Zap } from 'lucide-react';
import { GYM_INFO, WHY_BRAVE_POINTS } from '../data/gymData';

interface PersonalTrainingProps {
  onBookTrial: () => void;
}

export const PersonalTraining: React.FC<PersonalTrainingProps> = ({ onBookTrial }) => {
  return (
    <section className="py-24 bg-zinc-950 relative border-t border-white/5 overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[400px] bg-amber-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* PT Banner Hero Box */}
        <div className="bg-gradient-to-br from-zinc-900 via-zinc-900/90 to-zinc-950 border border-amber-400/30 rounded-3xl p-8 sm:p-12 lg:p-16 mb-20 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-4xl">
            
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Zap className="w-3.5 h-3.5 fill-amber-400" />
              <span>1-On-1 Personal Training</span>
            </div>

            {/* Banner Title */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-none mb-6">
              {GYM_INFO.ptBannerTitle}
            </h2>

            {/* Banner Description */}
            <p className="text-zinc-300 text-base sm:text-lg md:text-xl leading-relaxed font-light mb-10 max-w-3xl italic">
              &ldquo;{GYM_INFO.ptDescription}&rdquo;
            </p>

            {/* PT CTA */}
            <button
              onClick={onBookTrial}
              id="pt-book-trial-btn"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-zinc-950 font-black px-8 py-4 rounded-2xl text-base uppercase tracking-wider transition-all duration-300 transform hover:-translate-y-1 shadow-[0_0_30px_rgba(245,158,11,0.4)] cursor-pointer group"
            >
              <span>Book Your Free Trial</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Why Brave Gym Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h3 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight mb-3">
            WHY BRAVE GYM?
          </h3>
          <p className="text-sm font-bold text-amber-400 uppercase tracking-widest">
            Built For Real Movement, Discipline & Unstoppable Progress
          </p>
        </div>

        {/* Why Brave Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_BRAVE_POINTS.map((point, index) => (
            <div
              key={index}
              className="bg-zinc-900/60 backdrop-blur-md border border-white/5 hover:border-amber-400/40 rounded-2xl p-6 flex items-start gap-4 transition-all duration-300 hover:bg-zinc-900/80 group"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5 group-hover:bg-amber-400 group-hover:text-zinc-950 transition-colors">
                <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-200 group-hover:text-white leading-snug">
                  {point}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
