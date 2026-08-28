"use client";

import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';

export type ButtonVariant = 'purple' | 'cyan' | 'emerald' | 'amber' | 'dark' | 'glass';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButterButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const ButterButton: React.FC<ButterButtonProps> = ({
  children,
  variant = 'purple',
  size = 'md',
  icon,
  iconPosition = 'right',
  className = '',
  onClick,
  disabled,
  ...props
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const updateCoordinates = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current || disabled) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCursorPos({ x, y });
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    updateCoordinates(e);
    setIsHovered(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    updateCoordinates(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    updateCoordinates(e);
    setIsHovered(false);
  };

  // Color configurations
  const variantStyles: Record<
    ButtonVariant,
    {
      baseBorder: string;
      baseBg: string;
      baseText: string;
      hoverText: string;
      wipeBg: string;
      glowShadow: string;
    }
  > = {
    purple: {
      baseBorder: 'border-purple-500/40 hover:border-purple-300',
      baseBg: 'bg-[#0E101B]',
      baseText: 'text-purple-300',
      hoverText: 'group-hover:text-white',
      wipeBg: 'bg-gradient-to-tr from-[#8B00EE] via-[#A855F7] to-[#EC4899]',
      glowShadow: 'shadow-[0_0_25px_rgba(139,0,238,0.45)]',
    },
    cyan: {
      baseBorder: 'border-cyan-500/40 hover:border-cyan-300',
      baseBg: 'bg-[#0A121E]',
      baseText: 'text-cyan-300',
      hoverText: 'group-hover:text-slate-950 font-black',
      wipeBg: 'bg-gradient-to-tr from-[#06B6D4] via-[#38BDF8] to-[#60A5FA]',
      glowShadow: 'shadow-[0_0_25px_rgba(6,182,212,0.45)]',
    },
    emerald: {
      baseBorder: 'border-emerald-500/40 hover:border-emerald-300',
      baseBg: 'bg-[#061712]',
      baseText: 'text-emerald-300',
      hoverText: 'group-hover:text-slate-950 font-black',
      wipeBg: 'bg-gradient-to-tr from-[#059669] via-[#10B981] to-[#34D399]',
      glowShadow: 'shadow-[0_0_25px_rgba(16,185,129,0.45)]',
    },
    amber: {
      baseBorder: 'border-amber-500/40 hover:border-amber-300',
      baseBg: 'bg-[#181106]',
      baseText: 'text-amber-300',
      hoverText: 'group-hover:text-slate-950 font-black',
      wipeBg: 'bg-gradient-to-tr from-[#D97706] via-[#F59E0B] to-[#FBBF24]',
      glowShadow: 'shadow-[0_0_25px_rgba(245,158,11,0.45)]',
    },
    dark: {
      baseBorder: 'border-white/20 hover:border-white/40',
      baseBg: 'bg-[#08090F]',
      baseText: 'text-slate-300',
      hoverText: 'group-hover:text-white',
      wipeBg: 'bg-gradient-to-tr from-[#1E2235] via-[#2A304B] to-[#3B4263]',
      glowShadow: 'shadow-[0_0_20px_rgba(255,255,255,0.1)]',
    },
    glass: {
      baseBorder: 'border-white/15 hover:border-purple-400/50',
      baseBg: 'bg-white/[0.03]',
      baseText: 'text-purple-200',
      hoverText: 'group-hover:text-white',
      wipeBg: 'bg-gradient-to-tr from-[#8B00EE]/80 via-[#6366F1]/80 to-[#A855F7]/80 backdrop-blur-md',
      glowShadow: 'shadow-[0_0_20px_rgba(139,0,238,0.3)]',
    },
  };

  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'px-3.5 py-1.5 text-xs rounded-lg gap-1.5',
    md: 'px-5 py-2.5 text-xs sm:text-sm rounded-xl gap-2',
    lg: 'px-7 py-3.5 text-sm sm:text-base rounded-2xl gap-2.5 font-extrabold',
  };

  const currentVariant = variantStyles[variant];

  return (
    <button
      ref={buttonRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      disabled={disabled}
      className={`
        group relative inline-flex items-center justify-center font-mono font-bold tracking-wider uppercase
        border overflow-hidden select-none cursor-pointer transition-all duration-300
        ${currentVariant.baseBg}
        ${currentVariant.baseBorder}
        ${currentVariant.baseText}
        ${sizeStyles[size]}
        ${isHovered ? currentVariant.glowShadow : ''}
        ${disabled ? 'opacity-40 cursor-not-allowed filter grayscale' : 'active:scale-95'}
        ${className}
      `}
      {...props}
    >
      {/* Dynamic Cursor-Positioned Color Wipe Circle */}
      <span
        className={`
          absolute pointer-events-none rounded-full transition-transform duration-500 ease-out
          ${currentVariant.wipeBg}
        `}
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          width: '320px',
          height: '320px',
          marginLeft: '-160px',
          marginTop: '-160px',
          transform: isHovered ? 'scale(1.5)' : 'scale(0)',
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Button Content Layer (Stays Above the Wipe) */}
      <span className={`relative z-10 flex items-center gap-2 transition-colors duration-300 ${currentVariant.hoverText}`}>
        {icon && iconPosition === 'left' && (
          <span className="transition-transform duration-300 group-hover:-translate-x-0.5">
            {icon}
          </span>
        )}
        
        <span>{children}</span>

        {icon && iconPosition === 'right' && (
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            {icon}
          </span>
        )}
      </span>
    </button>
  );
};
