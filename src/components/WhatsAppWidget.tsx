import React from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';

export const WhatsAppWidget: React.FC = () => {
  const whatsappUrl = `https://wa.me/923225133336?text=${encodeURIComponent(
    'Hi Brave Gym, I want to book my free trial class.'
  )}`;

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex items-center gap-3">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Brave Gym on WhatsApp"
        className="relative group bg-[#25D366] hover:bg-[#20ba5a] text-white h-12 md:h-14 min-w-[3rem] md:min-w-[3.5rem] px-3 md:px-3.5 rounded-full shadow-[0_0_25px_rgba(37,211,102,0.5)] hover:shadow-[0_0_35px_rgba(37,211,102,0.8)] transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center cursor-pointer border border-white/20"
      >
        {/* Pulsing outer ping animation */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping pointer-events-none" />

        {/* WhatsApp Vector Icon */}
        <WhatsAppIcon className="w-6 h-6 md:w-7 md:h-7 text-white relative z-10 shrink-0" />

        {/* Hover label for desktop */}
        <span className="hidden md:block max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-xs font-black uppercase tracking-wider pl-0 group-hover:pl-2 relative z-10 text-white">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
};
