import React from 'react';

interface BraveLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
}

export const BraveLogo: React.FC<BraveLogoProps> = ({
  className = '',
  size = 'md',
}) => {
  // Height configurations tailored to the exact aspect ratio of the logo image
  const sizeStyles = {
    sm: 'h-8 sm:h-9 md:h-10 w-auto',
    md: 'h-11 sm:h-12 md:h-14 w-auto',
    lg: 'h-16 sm:h-20 w-auto',
    xl: 'h-24 sm:h-28 w-auto',
  };

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo.png"
        alt="Brave Gym - Home of Champions"
        className={`${sizeStyles[size]} object-contain drop-shadow-[0_4px_20px_rgba(217,119,6,0.3)] filter contrast-105`}
        loading="eager"
      />
    </div>
  );
};
