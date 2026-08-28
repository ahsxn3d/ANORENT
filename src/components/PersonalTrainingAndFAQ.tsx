import React, { useState } from 'react';
import { ChevronDown, Dumbbell, ShieldCheck, HelpCircle, PhoneCall, Sparkles, UserCheck, Flame, Trophy } from 'lucide-react';
import { GYM_INFO, FAQS } from '../data/gymData';

interface PersonalTrainingAndFAQProps {
  onBookTrial: () => void;
}

export const PersonalTrainingAndFAQ: React.FC<PersonalTrainingAndFAQProps> = ({ onBookTrial }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section className="py-24 relative bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 space-y-24">
        
        {/* Personal Training Banner Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900/90 via-zinc-900/50 to-zinc-950 border border-amber-400/30 p-8 sm:p-12 shadow-2xl">
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-widest">
                <Trophy className="w-4 h-4" />
                <span>1-on-1 Personal Training</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight leading-none">
                ACCELERATE YOUR GOALS WITH PRO COACHING
              </h2>

              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                Whether your goal is extreme body transformation, fight preparation, or strength conditioning, our certified national coaches design tailor-made protocols for your body.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                {[
                  { title: 'Customized Meal Plans', desc: 'Macros & Fat Loss' },
                  { title: '1-on-1 Technique', desc: 'MMA, Boxing & Lifts' },
                  { title: 'Body Composition Analysis', desc: 'Weekly Metrics' },
                  { title: 'Rapid Transformations', desc: 'Guaranteed Results' },
                ].map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <UserCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-white uppercase">{feat.title}</div>
                      <div className="text-[10px] text-zinc-400">{feat.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={onBookTrial}
                  className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-black px-8 py-4 rounded-full text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] transform hover:scale-105 cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Apply for Personal Coaching</span>
                  <Sparkles className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Visual Stats Block */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 text-center">
                <div className="text-4xl sm:text-5xl font-black text-amber-400">98%</div>
                <div className="text-xs font-extrabold uppercase text-white mt-2">Goal Success Rate</div>
                <div className="text-[10px] text-zinc-400 mt-1">Fat Loss & Combat Prep</div>
              </div>

              <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 text-center">
                <div className="text-4xl sm:text-5xl font-black text-white">100+</div>
                <div className="text-xs font-extrabold uppercase text-amber-400 mt-2">Active PT Athletes</div>
                <div className="text-[10px] text-zinc-400 mt-1">Lahore Hub</div>
              </div>

              <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 text-center col-span-2">
                <div className="flex items-center justify-center gap-2 text-amber-400 font-extrabold text-sm uppercase">
                  <Flame className="w-4 h-4" />
                  <span>Limited PT Slots Available Each Month</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
              <HelpCircle className="w-4 h-4" />
              <span>Got Questions?</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          {/* FAQ Accordion List */}
          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-3xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-extrabold text-sm sm:text-base text-white uppercase tracking-wide hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <div className={`p-2 rounded-full bg-zinc-800 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-amber-400' : 'text-zinc-400'}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
