import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

export const WhatsAppButton: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsappUrl = `https://wa.me/${GYM_INFO.rawPhone}?text=${encodeURIComponent(
    'Hi Brave Gym! I am interested in booking a free trial session at Packages Mall, Lahore.'
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Tooltip badge */}
      {showTooltip && (
        <div className="bg-zinc-900/95 text-white border border-emerald-500/30 rounded-2xl p-3 shadow-2xl backdrop-blur-xl max-w-xs animate-bounce text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <span className="font-bold">Chat with Brave Gym Desk</span>
          </div>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-zinc-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct WhatsApp Contact"
        className="relative group bg-emerald-500 hover:bg-emerald-400 text-zinc-950 p-4 rounded-full shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:shadow-[0_0_40px_rgba(16,185,129,0.6)] transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center cursor-pointer border border-emerald-300/40"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-400 rounded-full border-2 border-zinc-950 animate-pulse" />
        <MessageSquare className="w-7 h-7 fill-zinc-950 stroke-[1.5]" />
      </a>
    </div>
  );
};
