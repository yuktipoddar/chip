import React from 'react';
import svgPaths from "../imports/svg-c2kqlsmhce";

type Screen = 'friends' | 'groups' | 'activity' | 'wallet';

interface GlobalNavigationProps {
  currentScreen: string;
  onNavigate: (screen: Screen) => void;
}

// Friends icon components
function FriendsIcon({ isActive }: { isActive: boolean }) {
  return (
    <div className="relative shrink-0 size-[19.994px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p2289b540} id="Vector" stroke={isActive ? "black" : "#B0B4BC"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66613" />
          <path d={svgPaths.p30c3e00} id="Vector_2" stroke={isActive ? "black" : "#B0B4BC"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66613" />
        </g>
      </svg>
    </div>
  );
}

// Groups icon components  
function GroupsIcon({ isActive }: { isActive: boolean }) {
  return (
    <div className="relative shrink-0 size-[19.994px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_14_411)" id="Icon">
          <path d={svgPaths.p2dbcf400} id="Vector" stroke={isActive ? "black" : "#B0B4BC"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66613" />
          <path d={svgPaths.pf88ad80} id="Vector_2" stroke={isActive ? "black" : "#B0B4BC"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66613" />
          <path d={svgPaths.p3ffbf180} id="Vector_3" stroke={isActive ? "black" : "#B0B4BC"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66613" />
          <path d={svgPaths.p1c583080} id="Vector_4" stroke={isActive ? "black" : "#B0B4BC"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66613" />
        </g>
        <defs>
          <clipPath id="clip0_14_411">
            <rect fill="white" height="19.9936" width="19.9936" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

// Activity icon components
function ActivityIcon({ isActive }: { isActive: boolean }) {
  return (
    <div className="relative shrink-0 size-[19.994px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_14_408)" id="Icon">
          <path d={svgPaths.p2025b600} id="Vector" stroke={isActive ? "black" : "#B0B4BC"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66613" />
        </g>
        <defs>
          <clipPath id="clip0_14_408">
            <rect fill="white" height="19.9936" width="19.9936" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

// Wallet icon components
function WalletIcon({ isActive }: { isActive: boolean }) {
  return (
    <div className="relative shrink-0 size-[19.994px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_14_404)" id="Icon">
          <path d={svgPaths.p35858880} id="Vector" stroke={isActive ? "black" : "#B0B4BC"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66613" />
          <path d={svgPaths.pd9c9180} id="Vector_2" stroke={isActive ? "black" : "#B0B4BC"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66613" />
        </g>
        <defs>
          <clipPath id="clip0_14_404">
            <rect fill="white" height="19.9936" width="19.9936" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function NavButton({ label, isActive, icon, onClick }: { 
  label: string; 
  isActive: boolean; 
  icon: React.ReactNode; 
  onClick: () => void;
}) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-1 py-2 px-3 min-w-[64px]"
    >
      <div className="flex items-center justify-center h-[20px]">
        {icon}
      </div>
      <p className={`font-['Inter:Regular',_sans-serif] font-normal leading-[16px] not-italic text-[12px] text-nowrap ${isActive ? 'text-black' : 'text-[#b0b4bc]'}`}>
        {label}
      </p>
    </button>
  );
}

export function GlobalNavigation({ currentScreen, onNavigate }: GlobalNavigationProps) {
  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-white/80 backdrop-blur-md flex items-center justify-center px-4 py-1 rounded-full shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] z-50" data-name="GlobalNavigation">
      <NavButton
        label="Friends"
        isActive={currentScreen === 'friends'}
        icon={<FriendsIcon isActive={currentScreen === 'friends'} />}
        onClick={() => onNavigate('friends')}
      />
      <NavButton
        label="Groups"
        isActive={currentScreen === 'groups'}
        icon={<GroupsIcon isActive={currentScreen === 'groups'} />}
        onClick={() => onNavigate('groups')}
      />
      <NavButton
        label="Activity"
        isActive={currentScreen === 'activity'}
        icon={<ActivityIcon isActive={currentScreen === 'activity'} />}
        onClick={() => onNavigate('activity')}
      />
      <NavButton
        label="Wallet"
        isActive={currentScreen === 'wallet'}
        icon={<WalletIcon isActive={currentScreen === 'wallet'} />}
        onClick={() => onNavigate('wallet')}
      />
    </div>
  );
}