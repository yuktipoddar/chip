import React from 'react';
import { Settings, Bell, CreditCard, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import { Card } from './ui/card';
import { Switch } from './ui/switch';

export function ProfileScreen() {
  const menuItems = [
    {
      id: 'notifications',
      icon: Bell,
      label: 'Notifications',
      description: 'Push notifications and email alerts',
      type: 'toggle',
      enabled: true
    },
    {
      id: 'payment',
      icon: CreditCard,
      label: 'Payment Methods',
      description: 'Manage your cards and bank accounts',
      type: 'navigation'
    },
    {
      id: 'help',
      icon: HelpCircle,
      label: 'Help & Support',
      description: 'FAQs and contact support',
      type: 'navigation'
    },
    {
      id: 'settings',
      icon: Settings,
      label: 'App Settings',
      description: 'Privacy, security, and preferences',
      type: 'navigation'
    }
  ];

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-8 pt-16 pb-8">
        <h1 className="font-['Instrument_Serif'] text-3xl text-foreground mb-8 text-[48px]">
          Profile
        </h1>
        
        {/* User Info */}
        <div className="flex items-center space-x-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-2xl">
            👨‍💼
          </div>
          <div>
            <h2 className="font-['Instrument_Sans'] font-medium text-foreground mb-1">
              Alex Johnson
            </h2>
            <p className="font-['Instrument_Sans'] text-sm text-muted-foreground">
              alex.johnson@email.com
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-8 mb-12">
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center">
            <p className="font-['Instrument_Serif'] text-2xl text-foreground mb-1">3</p>
            <p className="font-['Instrument_Sans'] text-xs text-muted-foreground uppercase tracking-wider">
              Groups
            </p>
          </div>
          <div className="text-center">
            <p className="font-['Instrument_Serif'] text-2xl text-foreground mb-1">$1,247</p>
            <p className="font-['Instrument_Sans'] text-xs text-muted-foreground uppercase tracking-wider">
              Total Split
            </p>
          </div>
          <div className="text-center">
            <p className="font-['Instrument_Serif'] text-2xl text-foreground mb-1">24</p>
            <p className="font-['Instrument_Sans'] text-xs text-muted-foreground uppercase tracking-wider">
              Expenses
            </p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-8 space-y-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          
          return (
            <Card 
              key={item.id}
              className="p-6 bg-card border-border hover:bg-muted/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                    <Icon className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <p className="font-['Instrument_Sans'] font-medium text-foreground">
                      {item.label}
                    </p>
                    <p className="font-['Instrument_Sans'] text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
                
                {item.type === 'toggle' ? (
                  <Switch checked={item.enabled} />
                ) : (
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Sign Out */}
      <div className="px-8 mt-8">
        <Card className="p-6 bg-card border-border hover:bg-muted/50 transition-colors cursor-pointer">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
              <LogOut className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <p className="font-['Instrument_Sans'] font-medium text-destructive">
                Sign Out
              </p>
              <p className="font-['Instrument_Sans'] text-sm text-muted-foreground">
                Sign out of your account
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}