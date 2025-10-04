import React from 'react';

interface ChipLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export function ChipLogo({ size = 'md', showText = true, className = '' }: ChipLogoProps) {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8', 
    lg: 'w-12 h-12'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  };

  return (
    <div className={`flex items-center space-x-2 ${className}`}>

      {showText && (
        <span className={`font-bold text-foreground ${textSizes[size]} tracking-tight`}>
          Chip
        </span>
      )}
    </div>
  );
}