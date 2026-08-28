"use client";

import React from 'react';
import { motion } from 'motion/react';

export interface KineticTextProps {
  text: string;
  highlightWords?: string[];
  highlightVariant?: 'pure-purple' | 'purple-cyan' | 'emerald' | 'amber' | 'cyan';
  className?: string;
  as?: 'p' | 'h1' | 'h2' | 'h3' | 'span' | 'div';
  staggerDelay?: number;
  initialDelay?: number;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  highlightWords = [],
  highlightVariant = 'amber',
  className = 'text-sm sm:text-base text-zinc-300',
  as = 'p',
  staggerDelay = 0.018,
  initialDelay = 0.05,
}) => {
  // Vibrant text highlight styling directly applied to animated characters
  const highlightStyles: Record<string, string> = {
    'pure-purple': 'text-[#C084FC] font-extrabold drop-shadow-[0_0_12px_rgba(192,132,252,0.6)]',
    'purple-cyan': 'text-[#38BDF8] font-extrabold drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]',
    emerald: 'text-[#34D399] font-extrabold drop-shadow-[0_0_12px_rgba(52,211,153,0.6)]',
    amber: 'text-amber-400 font-extrabold drop-shadow-[0_0_14px_rgba(251,191,36,0.65)]',
    cyan: 'text-cyan-400 font-extrabold drop-shadow-[0_0_12px_rgba(6,182,212,0.6)]',
  };

  const words = text.split(' ');
  const Tag = as as React.ElementType;

  let globalCharCounter = 0;

  return (
    <Tag className={`leading-relaxed ${className}`} aria-label={text}>
      {words.map((word, wordIndex) => {
        // Strip punctuation to test for highlighted keyword match
        const cleanWord = word.toLowerCase().replace(/[^a-z0-9]/g, '');
        const isHighlighted = highlightWords.some((hw) =>
          word.toLowerCase().includes(hw.toLowerCase()) || cleanWord.includes(hw.toLowerCase())
        );

        const highlightClass = isHighlighted
          ? highlightStyles[highlightVariant] || highlightStyles['amber']
          : '';

        return (
          <span
            key={wordIndex}
            aria-hidden="true"
            className="inline-block mr-[0.28em] whitespace-nowrap select-none"
          >
            {word.split('').map((char) => {
              const letterIndex = globalCharCounter++;
              return (
                <motion.span
                  key={letterIndex}
                  className={`inline-block origin-bottom will-change-transform ${highlightClass}`}
                  initial={{
                    opacity: 0,
                    y: 24,
                    scale: 0.35,
                    rotateX: 40,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotateX: 0,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 16,
                    mass: 0.6,
                    delay: initialDelay + letterIndex * staggerDelay,
                  }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
};
