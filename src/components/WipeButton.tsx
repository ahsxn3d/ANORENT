"use client";

import React from 'react';

interface WipeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  text?: string;
  className?: string;
  icon?: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
}

export const WipeButton: React.FC<WipeButtonProps> = ({
  children,
  text,
  className = '',
  icon,
  onClick,
  type = 'button',
  disabled,
  ...props
}) => {
  const content = text || children;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        group relative inline-flex items-center justify-center overflow-hidden
        px-8 py-4 min-h-[48px]
        bg-zinc-900 border border-amber-500/30
        rounded-2xl transition-all duration-300
        shadow-[0_0_15px_rgba(0,0,0,0.6)] cursor-pointer select-none
        w-full sm:w-auto active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {/* Background Wipe Layer (Expands from left on hover) */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out z-0" />

      {/* Button Text Layer (Crisp Amber on resting, snaps to Pure Black on hover) */}
      <span className="relative z-10 flex items-center justify-center gap-2 text-amber-400 group-hover:text-zinc-950 font-black uppercase tracking-[0.2em] text-xs sm:text-sm transition-colors duration-300 select-none">
        <span>{content}</span>
        {icon && (
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            {icon}
          </span>
        )}
      </span>
    </button>
  );
};
