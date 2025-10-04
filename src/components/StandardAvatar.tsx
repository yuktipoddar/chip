import React from 'react';

interface StandardAvatarProps {
  avatar: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function StandardAvatar({ avatar, size = 'md', className = '' }: StandardAvatarProps) {
  const sizeClasses = {
    sm: 'size-[32px]',
    md: 'size-[39.997px]',
    lg: 'size-[48px]'
  };

  const textSizeClasses = {
    sm: 'text-[12px] leading-[16px] tracking-[-0.1px]',
    md: 'text-[14px] leading-[20px] tracking-[-0.1504px]',
    lg: 'text-[16px] leading-[22px] tracking-[-0.2px]'
  };

  return (
    <div className={`bg-white relative rounded-[2.06422e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 ${sizeClasses[size]} ${className}`}>
      <div className={`bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative ${sizeClasses[size]}`}>
        <p className={`font-['Inter:Regular',_sans-serif] font-normal not-italic relative shrink-0 text-[#1a1a1a] text-nowrap whitespace-pre ${textSizeClasses[size]}`}>
          {avatar}
        </p>
      </div>
    </div>
  );
}