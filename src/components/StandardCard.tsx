import React from 'react';

interface StandardCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'default' | 'highlighted';
}

export function StandardCard({ children, className = '', onClick, variant = 'default' }: StandardCardProps) {
  const baseClasses = "relative rounded-[16px] shrink-0 w-full";
  const interactiveClasses = onClick ? "cursor-pointer hover:shadow-md transition-shadow" : "";
  const variantClasses = variant === 'highlighted' 
    ? "bg-[rgba(88,86,214,0.1)]" 
    : "bg-white";
  const borderClasses = variant === 'highlighted'
    ? "border-[#5856d6] border-[0.615px]"
    : "border-[0.615px] border-gray-200";

  return (
    <div 
      className={`${baseClasses} ${variantClasses} ${interactiveClasses} ${className}`}
      onClick={onClick}
    >
      <div 
        aria-hidden="true" 
        className={`absolute ${borderClasses} border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)]`} 
      />
      <div className="size-full">
        {children}
      </div>
    </div>
  );
}