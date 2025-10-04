import React, { useState } from 'react';
import { ArrowLeft, Check, Receipt } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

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

interface ItemizationScreenProps {
  items: ReceiptItem[];
  members: GroupMember[];
  onItemAssignment: (itemId: string, memberIds: string[]) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function ItemizationScreen({ 
  items, 
  members, 
  onItemAssignment, 
  onContinue, 
  onBack 
}: ItemizationScreenProps) {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const togglePersonForItem = (itemId: string, memberId: string) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const currentAssignments = item.assignedTo;
    const newAssignments = currentAssignments.includes(memberId)
      ? currentAssignments.filter(id => id !== memberId)
      : [...currentAssignments, memberId];

    onItemAssignment(itemId, newAssignments);
  };

  const allItemsAssigned = items.every(item => item.assignedTo.length > 0);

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
          <h1 className="font-['Instrument_Serif'] text-xl text-foreground">
            Assign Items
          </h1>
          <div className="w-10" />
        </div>
        
        {/* Receipt Reference */}
        <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg border border-border">
          <Receipt className="w-5 h-5 text-foreground" />
          <div>
            <p className="font-['Instrument_Sans'] text-sm text-foreground">
              Bella Vista Restaurant
            </p>
            <p className="font-['Instrument_Sans'] text-xs text-muted-foreground">
              Receipt scanned • 5 items found
            </p>
          </div>
        </div>
      </div>

      {/* Member Selection */}
      <div className="px-8 mb-8">
        <div className="flex justify-center space-x-4">
          {members.map((member) => (
            <div key={member.id} className="text-center">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-2">
                <span className="text-sm">{member.avatar}</span>
              </div>
              <p className="font-['Instrument_Sans'] text-xs text-muted-foreground">
                {member.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Items List */}
      <div className="px-8 space-y-4">
        {items.map((item) => (
          <Card 
            key={item.id}
            className={`p-6 transition-all cursor-pointer ${
              selectedItem === item.id 
                ? 'bg-accent/10 border-accent' 
                : 'bg-card border-border hover:bg-muted/50'
            }`}
            onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-['Instrument_Sans'] font-medium text-foreground">
                  {item.name}
                </p>
                <p className="font-['Instrument_Sans'] text-muted-foreground">
                  ${item.price.toFixed(2)}
                </p>
              </div>
              {item.assignedTo.length > 0 && (
                <Badge className="bg-accent/20 text-accent border-accent/30">
                  <Check className="w-3 h-3 mr-1" />
                  Assigned
                </Badge>
              )}
            </div>

            {selectedItem === item.id && (
              <div className="border-t pt-4 mt-4 border-border">
                <p className="font-['Instrument_Sans'] text-sm text-muted-foreground mb-4">
                  Tap to assign:
                </p>
                <div className="flex space-x-3">
                  {members.map((member) => {
                    const isAssigned = item.assignedTo.includes(member.id);
                    return (
                      <button
                        key={member.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePersonForItem(item.id, member.id);
                        }}
                        className={`flex flex-col items-center p-3 rounded-lg transition-all ${
                          isAssigned 
                            ? 'bg-accent text-accent-foreground' 
                            : 'bg-muted hover:bg-muted/80'
                        }`}
                      >
                        <span className="text-lg mb-1">{member.avatar}</span>
                        <span className="font-['Instrument_Sans'] text-xs">
                          {member.name}
                        </span>
                        {item.assignedTo.length > 1 && isAssigned && (
                          <span className="font-['Instrument_Sans'] text-xs mt-1">
                            ${(item.price / item.assignedTo.length).toFixed(2)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {item.assignedTo.length > 0 && selectedItem !== item.id && (
              <div className="border-t pt-4 mt-4 border-border">
                <div className="flex items-center space-x-2">
                  <span className="font-['Instrument_Sans'] text-sm text-muted-foreground">
                    Assigned to:
                  </span>
                  {item.assignedTo.map((memberId) => {
                    const member = members.find(m => m.id === memberId);
                    return member ? (
                      <div key={memberId} className="flex items-center space-x-1">
                        <span className="text-sm">{member.avatar}</span>
                        <span className="font-['Instrument_Sans'] text-sm text-foreground">
                          {member.name}
                        </span>
                        {item.assignedTo.length > 1 && (
                          <span className="font-['Instrument_Sans'] text-xs text-muted-foreground">
                            (${(item.price / item.assignedTo.length).toFixed(2)})
                          </span>
                        )}
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Continue Button */}
      <div className="fixed bottom-0 left-0 right-0 p-8 bg-background border-t border-border">
        <Button
          onClick={onContinue}
          disabled={!allItemsAssigned}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 disabled:bg-muted disabled:text-muted-foreground"
        >
          Continue to Tax & Tip
        </Button>
      </div>
    </div>
  );
}