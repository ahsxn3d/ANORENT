import React, { useState } from 'react';
import { HelpCircle, ChevronDown, MessageSquare, Search, Sparkles } from 'lucide-react';
import { FAQ_ITEMS } from '../data/gymData';

interface FaqSectionProps {
  onOpenWhatsApp: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenWhatsApp }) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQ_ITEMS.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-24 bg-zinc-950 relative border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Help Center & FAQ</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-3">
            GOT QUESTIONS?
          </h2>
          <p className="text-sm font-semibold text-zinc-400 uppercase tracking-widest">
            Everything you need to know about starting your athlete journey at Brave Gym
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 max-w-lg mx-auto">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g. classes, location, beginners)..."
            className="w-full pl-12 pr-4 py-3 bg-zinc-900/80 border border-white/10 focus:border-amber-400 rounded-2xl text-sm text-white placeholder-zinc-500 outline-none transition-all shadow-inner"
          />
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 mb-12">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`bg-zinc-900/60 backdrop-blur-xl border transition-all duration-300 rounded-2xl overflow-hidden ${
                  isOpen
                    ? 'border-amber-400/50 shadow-[0_0_20px_rgba(245,158,11,0.15)] bg-zinc-900/90'
                    : 'border-white/5 hover:border-amber-400/30'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-extrabold text-base sm:text-lg text-white uppercase tracking-wide">
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-full bg-zinc-800 text-amber-400 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-amber-400 text-zinc-950' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm text-zinc-300 leading-relaxed border-t border-white/5 animate-in fade-in slide-in-from-top-1 duration-200">
                    <p className="font-normal">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="text-center py-8 text-zinc-500 text-sm">
              No matching questions found. Reach out to our front desk directly!
            </div>
          )}
        </div>

        {/* FAQ Bottom Support Callout */}
        <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-6 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-base font-bold text-white uppercase">Still have questions?</h4>
            <p className="text-xs text-zinc-400">Our desk team is available on WhatsApp 24/7 to help you pick the right class.</p>
          </div>
          <button
            onClick={onOpenWhatsApp}
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shrink-0 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-zinc-950" />
            <span>Chat On WhatsApp</span>
          </button>
        </div>

      </div>
    </section>
  );
};
