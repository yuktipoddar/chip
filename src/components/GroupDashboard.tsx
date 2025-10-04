import React from 'react';
import { Plus, ArrowLeft, UserPlus, MoreHorizontal } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';


interface Group {
  id: string;
  name: string;
  type: 'trip' | 'home' | 'couple' | 'other';
  members: any[];
  balance: number;
  expenses: any[];
}

interface GroupDashboardProps {
  group: Group;
  expenseAdded: boolean;
  paymentMade: boolean;
  onAddExpense: () => void;
  onSettleUp: () => void;
  onAddMembers: () => void;
  onBack: () => void;
  onReset: () => void;
}

export function GroupDashboard({ 
  group, 
  expenseAdded, 
  paymentMade, 
  onAddExpense, 
  onSettleUp, 
  onAddMembers,
  onBack, 
  onReset 
}: GroupDashboardProps) {
  const recentExpenses = [
    {
      id: '1',
      title: 'Bella Vista Dinner',
      amount: 89.47,
      date: 'Today',
      paidBy: 'You',
      participants: 3,
      isNew: expenseAdded
    },
    {
      id: '2',
      title: 'Coffee & Pastries',
      amount: 24.50,
      date: 'Yesterday',
      paidBy: 'Chloe',
      participants: 2,
      isNew: false
    },
    {
      id: '3',
      title: 'Lunch at Downtown',
      amount: 67.80,
      date: '2 days ago',
      paidBy: 'Ben',
      participants: 3,
      isNew: false
    }
  ];

  const isEmpty = group.members.length === 1 && recentExpenses.filter(e => !e.isNew).length === 0;

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-24 relative">
      {/* Header */}
      <div className="px-6 pt-20 pb-8">
        <div className="flex items-center justify-between mb-8">
          <Button 
            onClick={onBack}
            variant="ghost" 
            size="icon" 
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-semibold text-foreground font-[Instrument_Serif]">
            {group.name}
          </h1>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-muted-foreground hover:text-foreground"
          >
            <MoreHorizontal className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="text-center mb-8">
          <h2 className="text-5xl font-bold text-foreground mb-2 font-[Instrument_Serif]">
            {group.balance === 0 ? '$0.00' : 
             group.balance >= 0 ? '$' + Math.abs(group.balance).toFixed(2) : 
             '-$' + Math.abs(group.balance).toFixed(2)}
          </h2>
          <p className="text-muted-foreground text-lg">
            {group.balance > 0 ? 'You are owed' : 
             group.balance < 0 ? 'You owe' : 
             'All settled up'}
          </p>
        </div>

        {/* Members */}
        <div className="flex items-center justify-center space-x-4 mb-8">
          <div className="flex -space-x-3">
            {group.members.map((member, index) => (
              <div 
                key={index} 
                className="w-12 h-12 rounded-full bg-white border-2 border-white shadow-sm flex items-center justify-center"
              >
                <span className="text-lg">{member.avatar}</span>
              </div>
            ))}
          </div>
          <Button
            onClick={onAddMembers}
            variant="ghost"
            size="sm"
            className="text-accent hover:text-accent/80 bg-white/60 backdrop-blur text-base"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Invite
          </Button>
        </div>
      </div>

      {/* Settle Up Button */}
      {group.balance !== 0 && !paymentMade && (
        <div className="px-6 mb-8">
          <Button
            onClick={onSettleUp}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 shadow-sm text-base"
          >
            Settle Up ${Math.abs(group.balance).toFixed(2)}
          </Button>
        </div>
      )}

      {/* Empty State */}
      {isEmpty && !expenseAdded && (
        <div className="px-6 text-center py-16">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">💰</span>
          </div>
          <h3 className="text-foreground mb-2 text-lg font-semibold">
            Ready to split some bills?
          </h3>
          <p className="text-base text-muted-foreground mb-8">
            Add your first expense to get started
          </p>
        </div>
      )}

      {/* Recent Expenses */}
      {(!isEmpty || expenseAdded) && (
        <div className="px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Recent Expenses
            </h2>
            <Button variant="ghost" size="sm" className="text-muted-foreground text-sm">
              View all
            </Button>
          </div>

          <div className="space-y-4">
            {recentExpenses.map((expense) => (
              <Card 
                key={expense.id} 
                className={`p-6 transition-all shadow-sm ${
                  expense.isNew 
                    ? 'bg-accent/10 border-accent backdrop-blur' 
                    : 'bg-white/80 backdrop-blur border-border'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-foreground mb-1 text-base">
                      {expense.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {expense.date} • {expense.participants} people
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-foreground text-base">
                      ${expense.amount}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      by {expense.paidBy}
                    </p>
                  </div>
                </div>
                
                {expense.isNew && (
                  <div className="mt-4 pt-4 border-t border-accent/20">
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-accent">Chloe owes you:</span>
                        <span className="text-accent font-medium">$29.82</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-accent">Ben owes you:</span>
                        <span className="text-accent font-medium">$29.83</span>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>

          {(expenseAdded || paymentMade) && (
            <Button 
              onClick={onReset}
              variant="outline" 
              className="w-full mt-8 border-border text-muted-foreground hover:text-foreground bg-white/60 backdrop-blur text-base"
            >
              Reset Demo
            </Button>
          )}
        </div>
      )}

      {/* Floating Action Button */}
      <div className="fixed bottom-32 right-6">
        <Button
          onClick={onAddExpense}
          size="lg"
          className="w-14 h-14 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}