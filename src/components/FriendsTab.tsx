import React from 'react';
import { SharedBackground } from './SharedBackground';
import { StatusBar } from './StatusBar';

interface GroupMember {
  id: string;
  name: string;
  avatar: string;
}

interface Group {
  id: string;
  name: string;
  type: 'trip' | 'home' | 'couple' | 'other';
  members: GroupMember[];
  balance: number;
  expenses: any[];
}

interface FriendBalance {
  friend: GroupMember;
  youOwe: number;
  theyOwe: number;
  netBalance: number;
}

interface FriendsTabProps {
  groups: Group[];
  currentUser: GroupMember;
}

export function FriendsTab({ groups, currentUser }: FriendsTabProps) {
  // Calculate friend balances across all groups
  const calculateFriendBalances = (): FriendBalance[] => {
    const friendMap = new Map<string, FriendBalance>();

    groups.forEach(group => {
      group.members.forEach(member => {
        if (member.id === currentUser.id) return;

        const existingBalance = friendMap.get(member.id);
        
        // Simplified calculation - in reality this would be more complex
        // For now, we'll distribute group balance evenly among members
        const perPersonBalance = group.balance / (group.members.length - 1);
        
        if (existingBalance) {
          if (perPersonBalance > 0) {
            existingBalance.theyOwe += perPersonBalance;
          } else {
            existingBalance.youOwe += Math.abs(perPersonBalance);
          }
          existingBalance.netBalance = existingBalance.theyOwe - existingBalance.youOwe;
        } else {
          const youOwe = perPersonBalance < 0 ? Math.abs(perPersonBalance) : 0;
          const theyOwe = perPersonBalance > 0 ? perPersonBalance : 0;
          
          friendMap.set(member.id, {
            friend: member,
            youOwe,
            theyOwe,
            netBalance: theyOwe - youOwe
          });
        }
      });
    });

    return Array.from(friendMap.values()).sort((a, b) => Math.abs(b.netBalance) - Math.abs(a.netBalance));
  };

  const friendBalances = calculateFriendBalances();
  const totalYouOwe = friendBalances.reduce((sum, fb) => sum + fb.youOwe, 0);
  const totalYouAreOwed = friendBalances.reduce((sum, fb) => sum + fb.theyOwe, 0);
  const netBalance = totalYouAreOwed - totalYouOwe;

  return (
    <div className="relative size-full max-w-md mx-auto min-h-screen">
      <SharedBackground variant="home" />
      <StatusBar />
      
      <div className="relative z-10 min-h-screen pb-24">
        {/* Header */}
        <div className="px-6 pt-16 pb-8">
          <h1 className="font-['Instrument_Serif:Regular',_sans-serif] leading-[normal] not-italic text-[36px] text-black mb-2">
            Friends
          </h1>
          <div className="text-center mb-8">
            <h2 className="font-['Instrument_Serif:Regular',_sans-serif] leading-[normal] not-italic text-[48px] text-black mb-2">
              {netBalance >= 0 ? '$' + Math.abs(netBalance).toFixed(2) : '-$' + Math.abs(netBalance).toFixed(2)}
            </h2>
            <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[28px] text-[18px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
              {netBalance >= 0 ? 'You are owed overall' : 'You owe overall'}
            </p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="px-6 mb-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white relative rounded-[16px] shrink-0">
              <div aria-hidden="true" className="absolute border-[0.615px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
              <div className="size-full">
                <div className="box-border content-stretch flex flex-col items-center p-[16.615px] relative w-full">
                  <p className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[20px] mb-1" style={{ fontVariationSettings: "'wdth' 100" }}>
                    ${totalYouAreOwed.toFixed(2)}
                  </p>
                  <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] text-[12px] text-gray-500 text-center" style={{ fontVariationSettings: "'wdth' 100" }}>
                    You are owed
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white relative rounded-[16px] shrink-0">
              <div aria-hidden="true" className="absolute border-[0.615px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
              <div className="size-full">
                <div className="box-border content-stretch flex flex-col items-center p-[16.615px] relative w-full">
                  <p className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[20px] mb-1" style={{ fontVariationSettings: "'wdth' 100" }}>
                    ${totalYouOwe.toFixed(2)}
                  </p>
                  <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] text-[12px] text-gray-500 text-center" style={{ fontVariationSettings: "'wdth' 100" }}>
                    You owe
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Friends List */}
        <div className="px-6">
          <h2 className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[28px] text-[18px] text-gray-500 mb-6" style={{ fontVariationSettings: "'wdth' 100" }}>
            All friends
          </h2>
          
          {friendBalances.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-white/60 flex items-center justify-center mx-auto mb-4 shadow-sm">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[18px] mb-2" style={{ fontVariationSettings: "'wdth' 100" }}>
                No friends yet
              </h3>
              <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[20px] text-[14px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
                Join or create groups to start splitting expenses with friends
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {friendBalances.map((friendBalance) => (
                <div 
                  key={friendBalance.friend.id}
                  className="bg-white relative rounded-[16px] shrink-0 w-full"
                >
                  <div aria-hidden="true" className="absolute border-[0.615px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
                  <div className="size-full">
                    <div className="box-border content-stretch flex items-center justify-between p-[16.615px] relative w-full">
                      <div className="flex items-center gap-4">
                        <div className="bg-white relative rounded-[2.06422e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 size-[39.997px]">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[39.997px]">
                            <p className="font-['Inter:Regular',_sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1a1a1a] text-[14px] text-nowrap tracking-[-0.1504px] whitespace-pre">
                              {friendBalance.friend.avatar}
                            </p>
                          </div>
                        </div>
                        <div>
                          <h3 className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[16px] mb-1" style={{ fontVariationSettings: "'wdth' 100" }}>
                            {friendBalance.friend.name}
                          </h3>
                          {friendBalance.youOwe > 0 && friendBalance.theyOwe > 0 ? (
                            <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] text-[12px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
                              Multiple balances
                            </p>
                          ) : (
                            <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] text-[12px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
                              {friendBalance.netBalance === 0 ? 'All settled up' : 
                               friendBalance.netBalance > 0 ? 'Owes you' : 'You owe'}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        {friendBalance.netBalance === 0 ? (
                          <p className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-green-500 text-[16px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                            Settled
                          </p>
                        ) : (
                          <div>
                            <p className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[16px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                              {friendBalance.netBalance >= 0 ? '+' : ''}${Math.abs(friendBalance.netBalance).toFixed(2)}
                            </p>
                            {friendBalance.youOwe > 0 && friendBalance.theyOwe > 0 && (
                              <div className="text-right">
                                <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] text-[10px] text-green-500" style={{ fontVariationSettings: "'wdth' 100" }}>
                                  +${friendBalance.theyOwe.toFixed(2)}
                                </p>
                                <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] text-[10px] text-red-500" style={{ fontVariationSettings: "'wdth' 100" }}>
                                  -${friendBalance.youOwe.toFixed(2)}
                                </p>
                              </div>
                            )}
                          </div>
                        )}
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