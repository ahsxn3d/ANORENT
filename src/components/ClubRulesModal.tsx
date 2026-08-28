import React from 'react';
import { X, ShieldAlert, CheckCircle2, Flame, Award } from 'lucide-react';
import { CLUB_RULES } from '../data/gymData';
import { ButterButton } from './ButterButton';

interface ClubRulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ClubRulesModal: React.FC<ClubRulesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-zinc-900 border border-amber-400/40 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden text-zinc-100 max-h-[90vh] overflow-y-auto custom-scrollbar">
        
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-amber-500 text-zinc-950 font-black">
            <ShieldAlert className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
              BRAVE GYM CLUB RULES
            </h3>
            <p className="font-sans text-xs text-amber-500 font-bold uppercase tracking-[0.3em]">
              Athletic Code of Conduct & Facility Ethics
            </p>
          </div>
        </div>

        <p className="font-sans text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6 bg-zinc-950/60 p-4 rounded-2xl border border-white/10 font-normal">
          At Brave Gym, our culture is defined by humility, safety, and unwavering discipline. Every member, from beginner to active fighter, upholds these standards inside our facility at Packages Mall, Lahore.
        </p>

        {/* Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {CLUB_RULES.map((rule, idx) => (
            <div
              key={rule.id}
              className="bg-zinc-950/80 p-5 rounded-2xl border border-white/10 hover:border-amber-500/40 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                  {rule.category}
                </span>
                <span className="font-mono text-[10px] text-zinc-500">0{idx + 1}</span>
              </div>
              <h4 className="font-display font-black text-base text-white uppercase mb-1.5 flex items-center gap-2 tracking-tight">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{rule.title}</span>
              </h4>
              <p className="font-sans text-xs text-zinc-400 leading-relaxed font-normal">
                {rule.description}
              </p>
            </div>
          ))}
        </div>

        <ButterButton
          variant="amber"
          size="lg"
          onClick={onClose}
          className="w-full"
        >
          I Agree & Respect The Rules
        </ButterButton>

      </div>
    </div>
  );
};
