import React from 'react';
import svgPaths from "../imports/svg-c2kqlsmhce";

interface StandardHeaderProps {
  title: string;
  subtitle?: string;
  rightButton?: {
    onClick: () => void;
    icon: 'add' | 'search';
  };
  searchButton?: {
    onClick: () => void;
  };
}

function AddCircle() {
  return (
    <div className="size-[24px]" data-name="add-circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="add-circle">
          <path d={svgPaths.p2e6baa80} id="Vector" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M7.99998 12H16" id="Vector_2" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M12 16V7.99998" id="Vector_3" stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <g id="Vector_4" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function SearchIcon() {
  return (
    <div className="size-[24px]" data-name="Search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Search">
          <path d={svgPaths.p247c5b00} fill="black" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

export function StandardHeader({ title, subtitle, rightButton, searchButton }: StandardHeaderProps) {
  return (
    <div className="px-6 pt-16 pb-8">
      <div className="flex items-center justify-between mb-2">
        <h1 className="font-['Instrument_Serif:Regular',_sans-serif] leading-[normal] not-italic text-[36px] text-black">
          {title}
        </h1>
        <div className="flex items-center gap-3">
          {searchButton && (
            <button
              onClick={searchButton.onClick}
              className="flex items-center justify-center size-[40px] rounded-full bg-white shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:shadow-md transition-shadow"
            >
              <SearchIcon />
            </button>
          )}
          {rightButton && (
            <button
              onClick={rightButton.onClick}
              className="flex items-center justify-center size-[40px] rounded-full bg-white shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:shadow-md transition-shadow"
            >
              {rightButton.icon === 'add' && <AddCircle />}
              {rightButton.icon === 'search' && <SearchIcon />}
            </button>
          )}
        </div>
      </div>
      {subtitle && (
        <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[28px] text-[18px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}