"use client";

import React, { useState } from 'react';
import { Trophy, UserCheck, Flame, Sparkles, CheckCircle2, Send, ShieldCheck } from 'lucide-react';
import { ButterButton } from '@/components/ButterButton';

export default function PersonalTrainingPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: 'Fat Loss & Recomposition',
    timeSlot: 'Morning (07:00 AM - 11:00 AM)',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setIsSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pt-12 pb-20 space-y-20">
      <div className="text-center max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-2">
          <Trophy className="w-3.5 h-3.5 text-amber-500" />
          <span className="font-sans uppercase text-xs md:text-sm tracking-[0.3em] font-bold text-amber-500">1-on-1 VIP Coaching Protocols</span>
        </div>

        <h1 className="font-display font-black uppercase text-6xl sm:text-7xl md:text-8xl tracking-tighter leading-[0.85] text-white">
          BUILT AROUND YOUR GOAL.{' '}
          <span className="text-amber-500 drop-shadow-[0_0_30px_rgba(245,158,11,0.5)]">
            COACHED LIKE AN ATHLETE.
          </span>
        </h1>

        <p className="font-sans text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed font-normal">
          Accelerate your body transformation, fight preparation, or strength goals with dedicated 1-on-1 national championship coaches.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: 'Customized Macro & Meal Plans',
            desc: 'Calibrated nutrition protocols tailored to your body type for rapid fat loss and muscle retention without crash diets.',
            icon: Flame,
          },
          {
            title: '1-on-1 Technique & Ring Work',
            desc: 'Direct instruction in Muay Thai, Boxing, or Olympic lifts to hone biomechanics, speed, and injury-free form.',
            icon: ShieldCheck,
          },
          {
            title: 'Weekly Metric Tracking',
            desc: 'InBody composition tests, girth measurements, and performance benchmarks measured every 7 days.',
            icon: UserCheck,
          },
        ].map((card, idx) => {
          const IconComp = card.icon;
          return (
            <div
              key={idx}
              className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 hover:border-amber-500/40 rounded-3xl p-8 transition-all duration-300 hover:scale-[1.01] group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mb-6 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-all">
                  <IconComp className="w-6 h-6 stroke-[2.5]" />
                </div>
                <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight mb-2">
                  {card.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                  {card.desc}
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-2 font-sans text-xs font-bold text-amber-500 uppercase tracking-widest">
                <CheckCircle2 className="w-4 h-4" />
                <span>Guaranteed Results</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl mx-auto">
          
          <div className="text-center mb-10 space-y-2">
            <span className="font-sans uppercase text-xs md:text-sm tracking-[0.3em] font-bold text-amber-500 block">
              Apply for 1-on-1 Personal Training
            </span>
            <h2 className="font-display font-black uppercase text-4xl sm:text-5xl tracking-tight leading-[0.9] text-white">
              RESERVE YOUR PRIVATE COACHING SLOT
            </h2>
            <p className="font-sans text-xs sm:text-sm text-zinc-400">
              Our Head Coach will review your application and contact you directly via WhatsApp / Call.
            </p>
          </div>

          {isSubmitted ? (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-3xl p-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500 text-zinc-950 flex items-center justify-center mx-auto shadow-xl">
                <CheckCircle2 className="w-8 h-8 stroke-[3]" />
              </div>
              <h3 className="font-display font-black text-3xl text-white uppercase">APPLICATION RECEIVED!</h3>
              <p className="font-sans text-xs sm:text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                Thank you, <span className="text-amber-400 font-bold">{formData.name}</span>! Our head coach will contact you within 2 hours at <span className="text-white font-bold">{formData.phone}</span> to schedule your initial evaluation session at Packages Mall, Lahore.
              </p>
              <ButterButton
                variant="dark"
                size="md"
                onClick={() => setIsSubmitted(false)}
                className="mt-4"
              >
                Submit Another Request
              </ButterButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-sans text-xs font-bold uppercase tracking-widest text-zinc-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ali Hassan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-zinc-950/80 border border-white/10 focus:border-amber-500 rounded-full px-5 py-3 font-sans text-sm text-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-bold uppercase tracking-widest text-zinc-300 mb-2">
                    WhatsApp Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 0322 1234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-zinc-950/80 border border-white/10 focus:border-amber-500 rounded-full px-5 py-3 font-sans text-sm text-white outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-sans text-xs font-bold uppercase tracking-widest text-zinc-300 mb-2">
                    Primary Goal
                  </label>
                  <select
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    className="w-full bg-zinc-950 border border-white/10 focus:border-amber-500 rounded-full px-5 py-3 font-sans text-sm text-white outline-none transition-colors"
                  >
                    <option value="Fat Loss & Recomposition">Extreme Fat Loss & Shredding</option>
                    <option value="Muay Thai & Boxing Fight Prep">Muay Thai / Boxing Fight Prep</option>
                    <option value="Hybrid Strength & Muscle Building">Hybrid Power & Muscle Gain</option>
                    <option value="Athletic Performance & Mobility">Athletic Speed & Agility</option>
                  </select>
                </div>

                <div>
                  <label className="block font-sans text-xs font-bold uppercase tracking-widest text-zinc-300 mb-2">
                    Preferred Training Window
                  </label>
                  <select
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full bg-zinc-950 border border-white/10 focus:border-amber-500 rounded-full px-5 py-3 font-sans text-sm text-white outline-none transition-colors"
                  >
                    <option value="Morning (07:00 AM - 11:00 AM)">Morning (07:00 AM - 11:00 AM)</option>
                    <option value="Afternoon (12:00 PM - 04:00 PM)">Afternoon (12:00 PM - 04:00 PM)</option>
                    <option value="Evening (05:00 PM - 10:00 PM)">Evening (05:00 PM - 10:00 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-bold uppercase tracking-widest text-zinc-300 mb-2">
                  Injury History or Goals Note
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us briefly about your current fitness level, previous injuries, or specific targets..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-zinc-950/80 border border-white/10 focus:border-amber-500 rounded-3xl p-4 font-sans text-sm text-white outline-none transition-colors resize-none"
                />
              </div>

              <ButterButton
                variant="amber"
                size="lg"
                icon={<Send className="w-5 h-5" />}
                type="submit"
                className="w-full mt-4"
              >
                Submit 1-on-1 Coaching Application
              </ButterButton>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}
