import React from 'react';
import { SharedBackground } from './SharedBackground';
import { StatusBar } from './StatusBar';


interface Group {
  id: string;
  name: string;
  type: 'trip' | 'home' | 'couple' | 'other';
  members: any[];
  balance: number;
  expenses: any[];
}

interface HomeDashboardProps {
  groups: Group[];
  totalBalance: number;
  onGroupSelect: (group: Group) => void;
}

export function HomeDashboard({ groups, totalBalance, onGroupSelect }: HomeDashboardProps) {
  const recentActivity = [
    {
      id: '1',
      type: 'expense',
      title: 'Added Bella Vista Dinner',
      group: 'Foodie Crew',
      amount: 89.47,
      time: '2h',
      avatar: '👨‍💼'
    },
    {
      id: '2',
      type: 'payment',
      title: 'Sarah paid you',
      group: 'Weekend Trip', 
      amount: 25.00,
      time: '1d',
      avatar: '👩‍🎨'
    },
    {
      id: '3',
      type: 'expense',
      title: 'Added Coffee & Pastries',
      group: 'Roommates',
      amount: 12.50,
      time: '2d',
      avatar: '👩‍🦰'
    }
  ];

  return (
    <div className="relative size-full max-w-md mx-auto min-h-screen">
      <SharedBackground variant="home" />
      <StatusBar />
      
      <div className="relative z-10 min-h-screen pb-24">
        {/* Header */}
        <div className="px-6 pt-16 pb-8">

          <div className="text-center mb-8">
            <h1 className="font-['Instrument_Serif:Regular',_sans-serif] leading-[normal] not-italic text-[48px] text-black mb-2">
              {totalBalance >= 0 ? '$' + Math.abs(totalBalance).toFixed(2) : '-$' + Math.abs(totalBalance).toFixed(2)}
            </h1>
            <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[28px] text-[18px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
              {totalBalance >= 0 ? 'You are owed overall' : 'You owe overall'}
            </p>
          </div>
        </div>

        {/* Groups */}
        <div className="px-6 mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[28px] text-[18px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
              Your groups
            </h2>
          </div>
          
          <div className="space-y-3">
            {groups.map((group) => (
              <div 
                key={group.id}
                onClick={() => onGroupSelect(group)}
                className="bg-white relative rounded-[16px] shrink-0 w-full cursor-pointer hover:shadow-md transition-shadow"
              >
                <div aria-hidden="true" className="absolute border-[0.615px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
                <div className="size-full">
                  <div className="box-border content-stretch flex items-center justify-between p-[16.615px] relative w-full">
                    <div>
                      <h3 className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[16px] mb-1" style={{ fontVariationSettings: "'wdth' 100" }}>
                        {group.name}
                      </h3>
                      <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[20px] text-[14px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
                        {group.members.length} members
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[16px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                        {group.balance >= 0 ? '+' : ''}${Math.abs(group.balance).toFixed(2)}
                      </p>
                      <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] text-[12px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
                        {group.balance >= 0 ? 'you\'re owed' : 'you owe'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="px-6">
          <h2 className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[28px] text-[18px] text-gray-500 mb-6" style={{ fontVariationSettings: "'wdth' 100" }}>
            Recent activity
          </h2>
          
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div 
                key={activity.id}
                className="bg-white relative rounded-[16px] shrink-0 w-full"
              >
                <div aria-hidden="true" className="absolute border-[0.615px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
                <div className="size-full">
                  <div className="box-border content-stretch flex items-start gap-[15.995px] p-[16.615px] relative w-full">
                    <div className="bg-white relative rounded-[2.06422e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 size-[39.997px]">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[39.997px]">
                        <p className="font-['Inter:Regular',_sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1a1a1a] text-[14px] text-nowrap tracking-[-0.1504px] whitespace-pre">{activity.avatar}</p>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[16px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                          {activity.title}
                        </h3>
                        <p className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[16px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                          {activity.type === 'payment' ? '+' : ''}${activity.amount.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[20px] text-[14px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
                          {activity.group}
                        </p>
                        <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] text-[12px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}