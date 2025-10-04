import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';

interface GroupCreationProps {
  onCreateGroup: (groupData: { name: string; type: 'trip' | 'home' | 'couple' | 'other' }) => void;
  onBack: () => void;
}

export function GroupCreation({ onCreateGroup, onBack }: GroupCreationProps) {
  const [groupName, setGroupName] = useState('');
  const [selectedType, setSelectedType] = useState<'trip' | 'home' | 'couple' | 'other'>('other');

  const groupTypes = [
    { id: 'trip' as const, label: 'Trip', description: 'Vacations and travel expenses' },
    { id: 'home' as const, label: 'Home', description: 'Household and living expenses' },
    { id: 'couple' as const, label: 'Couple', description: 'Personal relationship expenses' },
    { id: 'other' as const, label: 'General', description: 'All other shared expenses' },
  ];

  const handleSubmit = () => {
    if (!groupName.trim()) return;
    onCreateGroup({ name: groupName.trim(), type: selectedType });
  };

  const canSubmit = groupName.trim().length > 0;

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="px-6 pt-16 pb-8">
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
            Create Group
          </h1>
          <Button
            onClick={handleSubmit}
            disabled={!canSubmit}
            variant="ghost"
            className="text-accent hover:text-accent/80 disabled:text-muted-foreground"
          >
            Done
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 space-y-12">
        {/* Group Name */}
        <div className="space-y-4">
          <label className="font-['Instrument_Sans'] text-sm font-medium text-foreground mt-[0px] mr-[0px] mb-[24px] ml-[0px] px-[0px] py-[12px]">
            Group name
          </label>
          <Input
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="Enter group name"
            className="bg-white/80 backdrop-blur border-border text-foreground placeholder:text-muted-foreground h-12"
            autoFocus
          />
        </div>

        {/* Group Type */}
        <div className="space-y-6">
          <label className="font-['Instrument_Sans'] text-sm font-medium text-foreground">
            Type
          </label>
          <div className="space-y-3">
            {groupTypes.map((type) => {
              const isSelected = selectedType === type.id;
              
              return (
                <Card
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`p-4 cursor-pointer transition-all border ${
                    isSelected 
                      ? 'bg-accent/10 border-accent shadow-sm' 
                      : 'bg-white/80 backdrop-blur border-border hover:bg-white/90'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className={`font-['Instrument_Sans'] font-medium block ${
                        isSelected ? 'text-accent' : 'text-foreground'
                      }`}>
                        {type.label}
                      </span>
                      <span className="font-['Instrument_Sans'] text-sm text-muted-foreground">
                        {type.description}
                      </span>
                    </div>
                    {isSelected && (
                      <Check className="w-5 h-5 text-accent" />
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Create Button */}
        <div className="pt-8">
          <Button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 disabled:bg-muted disabled:text-muted-foreground shadow-sm rounded-[200px]"
          >
            Create Group
          </Button>
        </div>
      </div>
    </div>
  );
}