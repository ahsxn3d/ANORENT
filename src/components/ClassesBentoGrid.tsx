import React, { useState } from 'react';
import { GYM_CLASSES } from '../data/gymData';
import { GymClass } from '../types';
import { ArrowUpRight, Flame, Clock, Users, Shield, Zap } from 'lucide-react';

interface ClassesBentoGridProps {
  onSelectClass: (classId: string) => void;
  selectedClassId?: string | null;
}

export const ClassesBentoGrid: React.FC<ClassesBentoGridProps> = ({ onSelectClass, selectedClassId }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Programs' },
    { id: 'combat', label: 'Combat Sports' },
    { id: 'performance', label: 'Performance & Hybrid' },
    { id: 'fitness', label: 'Fitness & Kids' },
  ];

  const filteredClasses = GYM_CLASSES.filter((c) => {
    if (activeCategory === 'all') return true;
    return c.category === activeCategory;
  });

  return (
    <section id="classes" className="py-24 relative bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
              <Zap className="w-4 h-4" />
              <span>World-Class Programs</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
              SELECT YOUR DISCIPLINE
            </h2>
            <p className="text-zinc-400 text-sm mt-2 max-w-xl">
              From raw heavy iron to championship combat ring sparring — choose your battlefield.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-amber-400 text-zinc-950 shadow-[0_0_15px_rgba(245,158,11,0.3)]'
                    : 'bg-zinc-900/60 text-zinc-400 hover:text-white border border-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClasses.map((item, index) => {
            const isFeatured = index === 0 || index === 4;
            const isSelected = selectedClassId === item.id;

            return (
              <div
                key={item.id}
                onClick={() => onSelectClass(item.id)}
                className={`group relative overflow-hidden rounded-3xl bg-zinc-900/40 backdrop-blur-xl border transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[340px] p-6 ${
                  isSelected
                    ? 'border-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.3)] scale-[1.01]'
                    : 'border-white/5 hover:border-amber-400/40 hover:scale-[1.01]'
                } ${isFeatured ? 'lg:col-span-2' : ''}`}
              >
                {/* Image Background & Gradient */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-60 contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/20" />
                </div>

                {/* Top Bar inside card */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-amber-400/20 border border-amber-400/40 text-amber-300 backdrop-blur-md">
                    {item.tagline}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-zinc-900/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white group-hover:bg-amber-400 group-hover:text-zinc-950 transition-colors duration-300">
                    <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                  </div>
                </div>

                {/* Bottom Content inside card */}
                <div className="relative z-10 mt-auto pt-12">
                  <div className="flex items-center gap-4 text-[11px] font-bold text-zinc-300 mb-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      {item.schedule}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                      {item.intensity}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-zinc-300 line-clamp-2 mt-2 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-amber-400 tracking-wider">
                      Book Free Trial
                    </span>
                    <span className="text-[11px] font-medium text-zinc-400">
                      Instructor Led
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
