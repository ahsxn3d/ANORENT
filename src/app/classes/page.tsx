"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { Clock, Users, Shield, Zap, Flame, Trophy, ChevronRight, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { BENTO_CLASSES } from '@/data/gymData';
import { useBooking } from '@/components/BookingContext';
import { ButterButton } from '@/components/ButterButton';

function ClassesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const categoryParam = searchParams.get('category');
  const [activeCategory, setActiveCategory] = useState<string>(categoryParam || 'all');
  
  const { openBooking } = useBooking();

  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(categoryParam);
    } else {
      setActiveCategory('all');
    }
  }, [categoryParam]);

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id);
    const params = new URLSearchParams(searchParams.toString());
    if (id === 'all') {
      params.delete('category');
    } else {
      params.set('category', id);
    }
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const categories = [
    { id: 'all', label: 'All Disciplines' },
    { id: 'combat', label: 'Combat Sports' },
    { id: 'performance', label: 'Hybrid & Performance' },
    { id: 'fitness', label: 'Fitness & Youth' },
  ];

  const classList = [
    {
      id: 'muay-thai',
      title: 'Muay Thai (Art of 8 Limbs)',
      category: 'combat',
      categoryLabel: 'Combat Sport',
      intensity: 'High Intensity & Sparring',
      schedule: 'Mon / Wed / Fri • 07:00 PM - 08:30 PM',
      coach: 'National Champion Pro Staff',
      description: 'Master brutal elbow strikes, knee bombs, low kicks, and tight clinch control. Full heavy bag work, pad work drills, and light sparring.',
      highlights: ['Clinching Techniques', 'Heavy Bag Conditioning', 'Shield & Pad Drills', 'Sparring Etiquette'],
      image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 'mma',
      title: 'MMA (Mixed Martial Arts)',
      category: 'combat',
      categoryLabel: 'Combat Sport',
      intensity: 'Pro Fighting Level',
      schedule: 'Tue / Thu / Sat • 08:00 PM - 09:30 PM',
      coach: 'Pro MMA Head Coach',
      description: 'Integrated combat discipline combining takedowns, submission grappling, wall wrestling along the octagon cage, and ground-and-pound mechanics.',
      highlights: ['Cage Wrestling', 'BJJ Submission Defense', 'Ground Control', 'Striking into Takedowns'],
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 'boxing',
      title: 'Boxing Class',
      category: 'combat',
      categoryLabel: 'Combat Sport',
      intensity: 'High Cardio & Footwork',
      schedule: 'Mon - Sat • 06:00 PM - 07:00 PM',
      coach: 'Pro Boxing Master Coach',
      description: 'The sweet science of punching mechanics, head movement, counter-striking, double-end bag rhythm, and high-intensity stamina builder.',
      highlights: ['Pivoting & Footwork', 'Combination Drilling', 'Speed Bag Rhythm', 'Core & Shoulder Stamina'],
      image: 'https://images.unsplash.com/photo-1509718443690-d8e2fb3474b7?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 'hybrid-athlete',
      title: 'Hybrid Athlete Training',
      category: 'performance',
      categoryLabel: 'Performance',
      intensity: 'Heavy Load & Speed',
      schedule: 'Daily • 07:00 AM - 10:00 AM & 05:00 PM - 09:00 PM',
      coach: 'Certified Strength & Conditioning Lead',
      description: 'Combines maximum strength powerlifting, aerobic capacity running, sled pushes, and explosive plyometrics for elite athletic output.',
      highlights: ['Olympic Deadlifts & Squats', 'Turf Sled Sprinting', 'VO2 Max Intervals', 'Structural Balance'],
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 'sport-specific',
      title: 'Sport-Specific Performance',
      category: 'performance',
      categoryLabel: 'Performance',
      intensity: 'Athletic Precision',
      schedule: 'Mon / Wed / Sat • By Appointment',
      coach: 'Athletic Performance Specialist',
      description: 'Custom strength, speed, lateral agility, and vertical jump protocols engineered for cricket, football, squash, and combat athletes.',
      highlights: ['Agility Ladder Drills', 'Vertical Explosiveness', 'Rotational Power', 'Injury Prevention'],
      image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 'fat-loss',
      title: 'Fat Loss Protocol & HIIT',
      category: 'fitness',
      categoryLabel: 'Fitness & Body',
      intensity: 'Extreme Calorie Burn',
      schedule: 'Mon - Sat • 08:00 AM & 06:30 PM',
      coach: 'Metabolic Conditioning Coach',
      description: 'High-energy metabolic circuit training combining battle ropes, kettlebells, rowers, and bodyweight intervals designed to torch body fat.',
      highlights: ['Targeted Fat Oxidation', 'Afterburn EPOC Effect', 'Calibrated Heart Rate', 'Lean Muscle Retention'],
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 'kids-performance',
      title: 'Kids Performance & Martial Arts',
      category: 'fitness',
      categoryLabel: 'Youth Training',
      intensity: 'Safe & Developmental',
      schedule: 'Tue / Thu / Sat • 04:30 PM - 05:30 PM',
      coach: 'Youth Martial Arts Coach',
      description: 'Instill discipline, confidence, posture, balance, and basic self-defense skills in a fun, safe, character-building environment.',
      highlights: ['Character & Confidence', 'Basic Self Defense', 'Agility & Coordination', 'Anti-Bullying Mindset'],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 'open-gym',
      title: 'Open Gym Facility Access',
      category: 'performance',
      categoryLabel: 'Facility',
      intensity: 'Self-Directed',
      schedule: 'Mon - Sat: 06:00 AM - 11:00 PM | Sun: 10:00 AM - 06:00 PM',
      coach: 'Floor Staff Duty',
      description: 'Full unguided access to heavy power racks, bumper plates, dumbbell racks up to 50kg, heavy bags, turf area, and recovery foam rollers.',
      highlights: ['Full Equipment Access', 'Heavy Bag Floor', 'Turf & Sleds', 'Locker & Shower Access'],
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const filtered = classList.filter((c) => {
    if (activeCategory === 'all') return true;
    return c.category === activeCategory;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:px-8 md:py-24 pt-12 pb-20 space-y-16">
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-2">
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          <span className="font-sans uppercase text-xs md:text-sm tracking-[0.3em] font-bold text-amber-500">Full Discipline Directory</span>
        </div>

        <h1 className="font-display font-black uppercase text-5xl sm:text-7xl md:text-8xl tracking-tighter leading-[0.85] text-white">
          TRAINING PROGRAMS &{' '}
          <span className="text-amber-500 drop-shadow-[0_0_30px_rgba(245,158,11,0.5)]">
            CLASS SCHEDULES
          </span>
        </h1>

        <p className="font-sans text-base md:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-normal">
          Every program is structured for progressive overload, technique mastery, and peak physical conditioning led by certified coaches.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-amber-400 text-zinc-950 shadow-[0_0_20px_rgba(245,158,11,0.4)] scale-105'
                  : 'bg-zinc-900/40 backdrop-blur-xl text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {filtered.map((item) => (
          <div
            key={item.id}
            id={item.id}
            className="group bg-zinc-900/40 backdrop-blur-xl border border-white/10 hover:border-amber-500/40 rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:scale-[1.01] shadow-2xl overflow-hidden relative"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden h-64 sm:h-72 border border-white/15 shadow-xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-95 hover:brightness-105 contrast-110 saturate-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0f] via-transparent to-transparent opacity-80" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full font-sans text-[10px] font-bold uppercase tracking-[0.2em] bg-amber-500 text-zinc-950 shadow-lg">
                  {item.categoryLabel}
                </span>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3 font-sans text-xs font-bold text-zinc-300 uppercase tracking-wider">
                  <span className="flex items-center gap-1.5 text-amber-500">
                    <Clock className="w-4 h-4" />
                    <span>{item.schedule}</span>
                  </span>
                  <span className="text-zinc-600">•</span>
                  <span className="text-zinc-400">{item.intensity}</span>
                </div>

                <h2 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight leading-tight group-hover:text-amber-400 transition-colors">
                  {item.title}
                </h2>

                <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                  {item.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-2 gap-2 pt-2">
                  {item.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-center gap-2 font-sans text-xs text-zinc-300 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-white/10">
                  <div className="font-sans text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Coach: <span className="text-white font-extrabold">{item.coach}</span>
                  </div>

                  <ButterButton
                    variant="amber"
                    size="sm"
                    icon={<ArrowUpRight className="w-4 h-4 stroke-[3]" />}
                    onClick={() => openBooking(item.title)}
                  >
                    Join Class
                  </ButterButton>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ClassesPage() { return <Suspense fallback={<div className="min-h-screen bg-[#0a0b0f] flex items-center justify-center text-amber-500">Loading...</div>}><ClassesContent /></Suspense>; }
