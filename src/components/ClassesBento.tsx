import React, { useState } from 'react';
import { Flame, Swords, Zap, Dumbbell, Activity, Unlock, Trophy, Users, Target, ArrowRight, Sparkles, Filter, CheckCircle } from 'lucide-react';
import { BENTO_CLASSES } from '../data/gymData';
import { GymClass } from '../types';

interface ClassesBentoProps {
  onBookTrial: (selectedClass?: string) => void;
  selectedClassId?: string | null;
}

export const ClassesBento: React.FC<ClassesBentoProps> = ({ onBookTrial, selectedClassId }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeClassModal, setActiveClassModal] = useState<GymClass | null>(null);

  const iconMap: Record<string, React.ElementType> = {
    Flame,
    Swords,
    Zap,
    Dumbbell,
    Activity,
    Unlock,
    Trophy,
    Users,
    Target
  };

  const categories = ['All', 'Combat', 'Conditioning', 'Strength', 'Specialized'];

  const filteredClasses = activeCategory === 'All'
    ? BENTO_CLASSES
    : BENTO_CLASSES.filter((c) => c.category === activeCategory);

  return (
    <section id="classes" className="py-24 bg-zinc-950 relative border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-amber-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Championship Training</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
            WHAT WE OFFER
          </h2>
          <p className="text-lg font-semibold text-zinc-400 uppercase tracking-wide">
            Training for Every Level, Every Goal, Every Brave Step
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-amber-400 text-zinc-950 shadow-[0_0_20px_rgba(245,158,11,0.35)] scale-105'
                  : 'bg-zinc-900/80 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredClasses.map((item, index) => {
            const IconComp = iconMap[item.iconName] || Dumbbell;
            const isHighlighted = selectedClassId === item.id;

            // Spanning layout logic for bento feel
            const isLarge = index === 0 || index === 1;

            return (
              <div
                key={item.id}
                id={`class-${item.id}`}
                className={`bg-zinc-900/50 backdrop-blur-md border ${
                  isHighlighted
                    ? 'border-amber-400 shadow-[0_0_30px_rgba(245,158,11,0.3)] ring-1 ring-amber-400'
                    : 'border-white/5 hover:border-amber-400/30'
                } rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 group relative overflow-hidden`}
              >
                {/* Decorative Rim Light Glow on Hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all pointer-events-none" />

                <div>
                  {/* Category & Intensity Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3 py-1 rounded-lg bg-zinc-800/80 text-amber-400 border border-amber-400/20 text-[10px] font-bold uppercase tracking-widest">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 bg-zinc-950/60 px-2.5 py-1 rounded-md border border-white/5">
                      Intensity: {item.intensity}
                    </span>
                  </div>

                  {/* Icon & Name */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400/20 to-amber-600/10 border border-amber-400/30 flex items-center justify-center text-amber-400 group-hover:bg-amber-400 group-hover:text-zinc-950 transition-colors shadow-inner">
                      <IconComp className="w-6 h-6 stroke-[2]" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider group-hover:text-amber-400 transition-colors">
                      {item.name}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-zinc-300 leading-relaxed mb-6 font-normal">
                    &ldquo;{item.description}&rdquo;
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-2 mb-8 bg-zinc-950/40 p-4 rounded-2xl border border-white/5">
                    {item.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-zinc-300">
                        <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-zinc-400 font-medium">
                    {item.scheduleHighlights}
                  </span>
                  
                  <button
                    onClick={() => onBookTrial(item.name)}
                    className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 transform group-hover:scale-105 shadow-[0_0_15px_rgba(245,158,11,0.25)] cursor-pointer"
                  >
                    <span>Book Trial</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section Bottom CTA */}
        <div className="text-center">
          <button
            onClick={() => onBookTrial()}
            id="classes-view-all-cta"
            className="inline-flex items-center gap-3 bg-zinc-900 hover:bg-zinc-800 text-amber-400 border border-amber-400/40 hover:border-amber-400 font-extrabold px-8 py-4 rounded-2xl text-sm uppercase tracking-wider transition-all shadow-lg hover:shadow-[0_0_25px_rgba(245,158,11,0.3)] cursor-pointer group"
          >
            <span>Book A Trial For Any Class</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
