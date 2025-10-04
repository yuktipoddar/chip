import React from 'react';
import { CreditCard, DollarSign, TrendingUp, Settings, Plus } from 'lucide-react';
import { SharedBackground } from './SharedBackground';
import { StatusBar } from './StatusBar';

export function WalletScreen() {
  const paymentMethods = [
    {
      id: '1',
      type: 'card',
      name: 'Chase Sapphire',
      number: '•••• 4242',
      isDefault: true
    },
    {
      id: '2', 
      type: 'card',
      name: 'Bank of America',
      number: '•••• 1234',
      isDefault: false
    }
  ];

  const recentTransactions = [
    {
      id: '1',
      type: 'payment_received',
      description: 'Payment from Sarah',
      amount: 25.00,
      date: 'Today',
      status: 'completed'
    },
    {
      id: '2',
      type: 'payment_sent', 
      description: 'Paid Ben for lunch',
      amount: -18.50,
      date: 'Yesterday',
      status: 'completed'
    },
    {
      id: '3',
      type: 'payment_received',
      description: 'Payment from Chloe',
      amount: 32.25,
      date: '2 days ago', 
      status: 'completed'
    }
  ];

  const chipBalance = 127.50;

  return (
    <div className="relative size-full max-w-md mx-auto min-h-screen">
      <SharedBackground variant="wallet" />
      <StatusBar />
      
      <div className="relative z-10 min-h-screen pb-24">
        {/* Header */}
        <div className="px-6 pt-16 pb-8">
          <div className="flex items-center justify-end mb-8">
            <button className="flex items-center justify-center size-[40px] rounded-full bg-white shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:shadow-md transition-shadow">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          
          {/* Chip Balance */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 mb-2">
              <DollarSign className="w-6 h-6 text-[#5856D6]" />
              <span className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[20px] text-[14px] text-gray-500 uppercase tracking-wider" style={{ fontVariationSettings: "'wdth' 100" }}>
                Chip Balance
              </span>
            </div>
            <h1 className="font-['Instrument_Serif:Regular',_sans-serif] leading-[normal] not-italic text-[48px] text-black mb-2">
              ${chipBalance.toFixed(2)}
            </h1>
            <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[20px] text-[16px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
              Available for instant transfers
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button className="h-12 bg-[#5856D6] hover:bg-[#5856D6]/90 text-white rounded-[12px] font-['Instrument_Sans:Medium',_sans-serif] font-medium text-[16px] shadow-sm transition-colors flex items-center justify-center" style={{ fontVariationSettings: "'wdth' 100" }}>
              <Plus className="w-4 h-4 mr-2" />
              Add Money
            </button>
            <button className="h-12 border border-gray-200 text-black hover:bg-gray-50 bg-white/60 backdrop-blur rounded-[12px] font-['Instrument_Sans:Medium',_sans-serif] font-medium text-[16px] shadow-sm transition-colors flex items-center justify-center" style={{ fontVariationSettings: "'wdth' 100" }}>
              <TrendingUp className="w-4 h-4 mr-2" />
              Cash Out
            </button>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="px-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[28px] text-[18px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
              Payment methods
            </h2>
            <button className="text-[#5856D6] font-['Instrument_Sans:Medium',_sans-serif] font-medium text-[14px] flex items-center" style={{ fontVariationSettings: "'wdth' 100" }}>
              <Plus className="w-4 h-4 mr-1" />
              Add
            </button>
          </div>

          <div className="space-y-3">
            {paymentMethods.map((method) => (
              <div 
                key={method.id}
                className="bg-white relative rounded-[16px] shrink-0 w-full"
              >
                <div aria-hidden="true" className="absolute border-[0.615px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
                <div className="size-full">
                  <div className="box-border content-stretch flex items-center justify-between p-[16.615px] relative w-full">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-[#5856D6]/10 flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-[#5856D6]" />
                      </div>
                      <div>
                        <p className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[16px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                          {method.name}
                        </p>
                        <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[20px] text-[14px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
                          {method.number}
                        </p>
                      </div>
                    </div>
                    {method.isDefault && (
                      <span className="text-xs bg-[#5856D6]/10 text-[#5856D6] px-2 py-1 rounded-full font-['Instrument_Sans:Medium',_sans-serif] font-medium" style={{ fontVariationSettings: "'wdth' 100" }}>
                        Default
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="px-6">
          <h2 className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[28px] text-[18px] text-gray-500 mb-4" style={{ fontVariationSettings: "'wdth' 100" }}>
            Recent activity
          </h2>
          
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div 
                key={transaction.id}
                className="bg-white relative rounded-[16px] shrink-0 w-full"
              >
                <div aria-hidden="true" className="absolute border-[0.615px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
                <div className="size-full">
                  <div className="box-border content-stretch flex items-center justify-between p-[16.615px] relative w-full">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        transaction.type === 'payment_received' 
                          ? 'bg-green-100 text-green-600' 
                          : 'bg-red-100 text-red-600'
                      }`}>
                        {transaction.type === 'payment_received' ? '↓' : '↑'}
                      </div>
                      <div>
                        <p className="font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[#1a1a1a] text-[14px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                          {transaction.description}
                        </p>
                        <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] text-[12px] text-gray-500" style={{ fontVariationSettings: "'wdth' 100" }}>
                          {transaction.date} • {transaction.status}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] text-[14px] ${
                        transaction.amount > 0 ? 'text-green-600' : 'text-[#1a1a1a]'
                      }`} style={{ fontVariationSettings: "'wdth' 100" }}>
                        {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                      </p>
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