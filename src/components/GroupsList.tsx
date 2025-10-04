import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SharedBackground } from './SharedBackground';
import { StatusBar } from './StatusBar';
import { StandardHeader } from './StandardHeader';

interface Group {
  id: string;
  name: string;
  type: 'trip' | 'home' | 'couple' | 'other';
  members: any[];
  balance: number;
  expenses: any[];
}

interface GroupsListProps {
  groups: Group[];
  onGroupSelect: (group: Group) => void;
  onCreateGroup: () => void;
}



export function GroupsList({ groups, onGroupSelect, onCreateGroup }: GroupsListProps) {
  const getTypeLabel = (type: Group['type']) => {
    switch (type) {
      case 'trip': return 'Trip';
      case 'home': return 'Home';
      case 'couple': return 'Couple';
      default: return 'General';
    }
  };

  return (
    <div className="relative size-full max-w-md mx-auto min-h-screen">
      <SharedBackground variant="groups" />
      <StatusBar />
      
      <div className="relative z-10 min-h-screen pb-24">
        <StandardHeader 
          title="Groups"
          subtitle={`${groups.length} active groups`}
          rightButton={{
            onClick: onCreateGroup,
            icon: 'add'
          }}
        />

        {/* Groups List */}
        <div className="px-6">
          {groups.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-white/60 flex items-center justify-center mx-auto mb-4 shadow-sm">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[18px] mb-2" style={{ fontVariationSettings: "'wdth' 100" }}>
                No groups yet
              </h3>
              <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[20px] text-[14px] text-gray-500 mb-8" style={{ fontVariationSettings: "'wdth' 100" }}>
                Create your first group to start splitting expenses
              </p>
              <button
                onClick={onCreateGroup}
                className="bg-[#5856D6] hover:bg-[#5856D6]/90 text-white px-6 py-3 rounded-[12px] font-['Instrument_Sans:Medium',_sans-serif] font-medium text-[16px] shadow-sm transition-colors"
                style={{ fontVariationSettings: "'wdth' 100" }}
              >
                Create Your First Group
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {groups.map((group) => (
                <div 
                  key={group.id}
                  onClick={() => onGroupSelect(group)}
                  className="bg-white relative rounded-[16px] shrink-0 w-full cursor-pointer hover:shadow-md transition-shadow group"
                >
                  <div aria-hidden="true" className="absolute border-[0.615px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
                  <div className="size-full">
                    <div className="box-border content-stretch flex flex-col p-[16.615px] relative w-full">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[16px] mb-1" style={{ fontVariationSettings: "'wdth' 100" }}>
                            {group.name}
                          </h3>
                          <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[20px] text-[14px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
                            {getTypeLabel(group.type)} • {group.members.length} members
                          </p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex -space-x-2">
                          {group.members.slice(0, 3).map((member, index) => (
                            <div 
                              key={index} 
                              className="bg-white relative rounded-[2.06422e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 size-[32px] border-2 border-white"
                            >
                              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[32px]">
                                <p className="font-['Inter:Regular',_sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#1a1a1a] text-[12px] text-nowrap tracking-[-0.1px] whitespace-pre">{member.avatar}</p>
                              </div>
                            </div>
                          ))}
                          {group.members.length > 3 && (
                            <div className="bg-gray-100 relative rounded-[2.06422e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 size-[32px] border-2 border-white">
                              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[32px]">
                                <p className="font-['Inter:Regular',_sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-gray-500 text-[12px] text-nowrap tracking-[-0.1px] whitespace-pre">
                                  +{group.members.length - 3}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[16px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                            {group.balance >= 0 ? '+' : ''}${Math.abs(group.balance).toFixed(2)}
                          </p>
                          <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] text-[12px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
                            {group.balance >= 0 ? 'you are owed' : 'you owe'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}