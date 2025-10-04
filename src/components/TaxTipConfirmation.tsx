import React from 'react';
import { ArrowLeft, Calculator, DollarSign } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Separator } from './ui/separator';

interface ReceiptItem {
  id: string;
  name: string;
  price: number;
  assignedTo: string[];
}

interface GroupMember {
  id: string;
  name: string;
  avatar: string;
}

interface TaxTipConfirmationProps {
  items: ReceiptItem[];
  members: GroupMember[];
  onConfirm: () => void;
  onBack: () => void;
}

export function TaxTipConfirmation({ items, members, onConfirm, onBack }: TaxTipConfirmationProps) {
  // Calculate totals
  const subtotalSum = items.reduce((sum, item) => sum + item.price, 0);
  const taxRate = 0.0875; // 8.75%
  const tipRate = 0.18; // 18%
  const tax = subtotalSum * taxRate;
  const tip = subtotalSum * tipRate;
  const total = subtotalSum + tax + tip;

  // Calculate per-person breakdowns
  const personTotals = members.reduce((acc, member) => {
    const memberSubtotal = items
      .filter(item => item.assignedTo.includes(member.id))
      .reduce((sum, item) => sum + (item.price / item.assignedTo.length), 0);
    
    const memberTax = memberSubtotal * taxRate;
    const memberTip = memberSubtotal * tipRate;
    const memberTotal = memberSubtotal + memberTax + memberTip;
    
    acc[member.id] = {
      subtotal: memberSubtotal,
      tax: memberTax,
      tip: memberTip,
      total: memberTotal
    };
    
    return acc;
  }, {} as Record<string, { subtotal: number; tax: number; tip: number; total: number }>);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="px-8 pt-16 pb-8">
        <div className="flex items-center justify-between mb-8">
          <Button 
            onClick={onBack}
            variant="ghost" 
            size="icon" 
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-['Instrument_Serif'] text-xl text-foreground text-[20px]">
            Review & Confirm
          </h1>
          <div className="w-10" />
        </div>
        
        <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg border border-border">
          <Calculator className="w-5 h-5 text-foreground" />
          <div>
            <p className="font-['Instrument_Serif'] text-xl text-foreground text-[36px]">
              ${total.toFixed(2)}
            </p>
            <p className="font-['Instrument_Sans'] text-sm text-muted-foreground">
              Total amount
            </p>
          </div>
        </div>
      </div>

      {/* Individual Breakdowns */}
      <div className="px-8 pb-8">
        <h2 className="font-['Instrument_Sans'] text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
          Individual Breakdown
        </h2>
        
        <div className="space-y-6">
          {members.map((member) => {
            const memberData = personTotals[member.id];
            if (memberData.subtotal === 0) return null;

            return (
              <Card key={member.id} className="p-6 bg-card border-border">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-lg">{member.avatar}</span>
                  </div>
                  <div>
                    <p className="font-['Instrument_Sans'] font-medium text-foreground">
                      {member.name}
                    </p>
                    <p className="font-['Instrument_Serif'] text-2xl text-accent font-[Inria_Sans]">
                      ${memberData.total.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="font-['Instrument_Sans'] text-muted-foreground">
                      Items subtotal
                    </span>
                    <span className="font-['Instrument_Sans'] text-foreground">
                      ${memberData.subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-['Instrument_Sans'] text-muted-foreground">
                      Tax (8.75%)
                    </span>
                    <span className="font-['Instrument_Sans'] text-foreground">
                      +${memberData.tax.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-['Instrument_Sans'] text-muted-foreground">
                      Tip (18%)
                    </span>
                    <span className="font-['Instrument_Sans'] text-foreground">
                      +${memberData.tip.toFixed(2)}
                    </span>
                  </div>
                  <Separator className="my-3 bg-border" />
                  <div className="flex justify-between font-medium">
                    <span className="font-['Instrument_Sans'] text-foreground">Total</span>
                    <span className="font-['Instrument_Sans'] text-foreground">
                      ${memberData.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Summary */}
        <Card className="mt-8 p-6 bg-accent/10 border-accent">
          <div className="flex items-center space-x-3 mb-4">
            <DollarSign className="w-6 h-6 text-accent" />
            <div>
              <p className="font-['Instrument_Sans'] font-medium text-accent">
                Split Summary
              </p>
              <p className="font-['Instrument_Sans'] text-sm text-accent/80">
                Tax and tip split proportionally
              </p>
            </div>
          </div>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="font-['Instrument_Sans'] text-accent">Subtotal</span>
              <span className="font-['Instrument_Sans'] text-accent">
                ${subtotalSum.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-['Instrument_Sans'] text-accent">Tax (8.75%)</span>
              <span className="font-['Instrument_Sans'] text-accent">
                +${tax.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-['Instrument_Sans'] text-accent">Tip (18%)</span>
              <span className="font-['Instrument_Sans'] text-accent">
                +${tip.toFixed(2)}
              </span>
            </div>
            <Separator className="my-2 bg-accent/30" />
            <div className="flex justify-between font-medium text-accent">
              <span className="font-['Instrument_Sans']">Total</span>
              <span className="font-['Instrument_Sans']">${total.toFixed(2)}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Confirm Button */}
      <div className="fixed bottom-0 left-0 right-0 p-8 bg-background border-t border-border">
        <Button
          onClick={onConfirm}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12"
        >
          Confirm & Add Expense
        </Button>
      </div>
    </div>
  );
}