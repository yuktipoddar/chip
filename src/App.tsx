import React, { useState } from 'react';
import { FriendsTab } from './components/FriendsTab';
import { GroupsList } from './components/GroupsList';
import { ActivityFeed } from './components/ActivityFeed';
import { WalletScreen } from './components/WalletScreen';
import { GroupDashboard } from './components/GroupDashboard';
import { GroupCreation } from './components/GroupCreation';
import { ItemizationScreen } from './components/ItemizationScreen';
import { TaxTipConfirmation } from './components/TaxTipConfirmation';
import { AddExpenseModal } from './components/AddExpenseModal';
import { SettleUpModal } from './components/SettleUpModal';
import { GlobalNavigation } from './components/GlobalNavigation';
import { AddMembersScreen } from './components/AddMembersScreen';
import { StatusBar } from './components/StatusBar';
import { ReceiptUploadScreen } from './components/ReceiptUploadScreen';

type Screen = 'friends' | 'groups' | 'activity' | 'wallet' | 'group-detail' | 'group-creation' | 'itemization' | 'confirmation' | 'add-members' | 'receipt-upload';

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

interface Group {
  id: string;
  name: string;
  type: 'trip' | 'home' | 'couple' | 'other';
  members: GroupMember[];
  balance: number;
  expenses: any[];
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('friends');
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [receiptItems, setReceiptItems] = useState<ReceiptItem[]>([]);
  const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);
  const [showSettleUpModal, setShowSettleUpModal] = useState(false);
  const [expenseAdded, setExpenseAdded] = useState(false);
  const [paymentMade, setPaymentMade] = useState(false);

  // Current user (Alex)
  const currentUser: GroupMember = { id: 'alex', name: 'You', avatar: '👨‍💼' };

  const allMembers: GroupMember[] = [
    { id: 'alex', name: 'You', avatar: '👨‍💼' },
    { id: 'chloe', name: 'Chloe', avatar: '👩‍🦰' },
    { id: 'ben', name: 'Ben', avatar: '👨‍🎓' },
    { id: 'sarah', name: 'Sarah', avatar: '👩‍🎨' },
  ];

  const [groups, setGroups] = useState<Group[]>([
    {
      id: '1',
      name: 'Foodie Crew',
      type: 'other',
      members: [allMembers[0], allMembers[1], allMembers[2]],
      balance: paymentMade ? 0 : (expenseAdded ? 29.82 : 8.75),
      expenses: []
    },
    {
      id: '2',
      name: 'Weekend Trip',
      type: 'trip',
      members: [allMembers[0], allMembers[3]],
      balance: -45.50,
      expenses: []
    },
    {
      id: '3',
      name: 'Roommates',
      type: 'home',
      members: [allMembers[0], allMembers[1]],
      balance: 12.30,
      expenses: []
    }
  ]);

  const mockReceiptItems: ReceiptItem[] = [
    { id: '1', name: 'Margherita Pizza', price: 18.99, assignedTo: [] },
    { id: '2', name: 'Caesar Salad', price: 12.50, assignedTo: [] },
    { id: '3', name: 'Truffle Fries', price: 8.75, assignedTo: [] },
    { id: '4', name: 'Craft Beer', price: 6.50, assignedTo: [] },
    { id: '5', name: 'Chocolate Brownie', price: 7.25, assignedTo: [] },
  ];

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
    setSelectedGroup(null);
  };

  const handleGroupSelect = (group: Group) => {
    setSelectedGroup(group);
    setCurrentScreen('group-detail');
  };

  const handleCreateGroup = (groupData: { name: string; type: 'trip' | 'home' | 'couple' | 'other' }) => {
    const newGroup: Group = {
      id: Date.now().toString(),
      name: groupData.name,
      type: groupData.type,
      members: [currentUser],
      balance: 0,
      expenses: []
    };
    setGroups(prev => [...prev, newGroup]);
    setSelectedGroup(newGroup);
    setCurrentScreen('group-detail');
  };

  const handleScanReceipt = () => {
    setShowAddExpenseModal(false);
    setCurrentScreen('receipt-upload');
  };

  const handleReceiptUploadComplete = () => {
    setReceiptItems(mockReceiptItems);
    setCurrentScreen('itemization');
  };

  const handleItemAssignment = (itemId: string, memberIds: string[]) => {
    setReceiptItems(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, assignedTo: memberIds }
          : item
      )
    );
  };

  const handleConfirmExpense = () => {
    setExpenseAdded(true);
    setGroups(prev => prev.map(g => 
      g.id === selectedGroup?.id 
        ? { ...g, balance: g.balance + 29.82 }
        : g
    ));
    setCurrentScreen('group-detail');
  };

  const handleSettleUp = () => {
    setPaymentMade(true);
    setGroups(prev => prev.map(g => 
      g.id === selectedGroup?.id 
        ? { ...g, balance: 0 }
        : g
    ));
    setShowSettleUpModal(false);
  };

  const totalBalance = groups.reduce((sum, group) => sum + group.balance, 0);

  return (
    <div className="min-h-screen bg-background">
      {currentScreen === 'friends' && (
        <FriendsTab 
          groups={groups}
          currentUser={currentUser}
        />
      )}
      
      {currentScreen === 'groups' && (
        <GroupsList 
          groups={groups}
          onGroupSelect={handleGroupSelect}
          onCreateGroup={() => setCurrentScreen('group-creation')}
        />
      )}
      
      {currentScreen === 'activity' && (
        <ActivityFeed />
      )}
      
      {currentScreen === 'wallet' && (
        <WalletScreen />
      )}
      
      {currentScreen === 'group-creation' && (
        <GroupCreation 
          onCreateGroup={handleCreateGroup}
          onBack={() => setCurrentScreen('groups')}
        />
      )}
      
      {currentScreen === 'group-detail' && selectedGroup && (
        <GroupDashboard 
          group={selectedGroup}
          expenseAdded={expenseAdded}
          paymentMade={paymentMade}
          onAddExpense={() => setShowAddExpenseModal(true)}
          onSettleUp={() => setShowSettleUpModal(true)}
          onAddMembers={() => setCurrentScreen('add-members')}
          onBack={() => setCurrentScreen('groups')}
          onReset={() => {
            setExpenseAdded(false);
            setPaymentMade(false);
            setGroups(prev => prev.map(g => 
              g.id === selectedGroup.id 
                ? { ...g, balance: 8.75 }
                : g
            ));
          }}
        />
      )}
      
      {currentScreen === 'itemization' && (
        <ItemizationScreen
          items={receiptItems}
          members={selectedGroup?.members || []}
          onItemAssignment={handleItemAssignment}
          onContinue={() => setCurrentScreen('confirmation')}
          onBack={() => setCurrentScreen('group-detail')}
        />
      )}
      
      {currentScreen === 'confirmation' && (
        <TaxTipConfirmation
          items={receiptItems}
          members={selectedGroup?.members || []}
          onConfirm={handleConfirmExpense}
          onBack={() => setCurrentScreen('itemization')}
        />
      )}
      
      {currentScreen === 'add-members' && selectedGroup && (
        <AddMembersScreen
          groupName={selectedGroup.name}
          onAddMembers={(memberIds) => {
            // Add selected members to the group
            const newMembers = allMembers.filter(m => memberIds.includes(m.id));
            setGroups(prev => prev.map(g => 
              g.id === selectedGroup.id 
                ? { ...g, members: [...g.members, ...newMembers.filter(nm => !g.members.find(em => em.id === nm.id))] }
                : g
            ));
            setCurrentScreen('group-detail');
          }}
          onBack={() => setCurrentScreen('group-detail')}
        />
      )}
      
      {currentScreen === 'receipt-upload' && (
        <ReceiptUploadScreen
          onBack={() => setCurrentScreen('group-detail')}
          onUploadComplete={handleReceiptUploadComplete}
        />
      )}

      {/* Modals */}
      {showAddExpenseModal && (
        <AddExpenseModal
          onScanReceipt={handleScanReceipt}
          onAddManually={() => {
            setShowAddExpenseModal(false);
            // Could implement manual entry screen here
          }}
          onClose={() => setShowAddExpenseModal(false)}
        />
      )}

      {showSettleUpModal && selectedGroup && (
        <SettleUpModal
          amount={selectedGroup.balance}
          onConfirm={handleSettleUp}
          onClose={() => setShowSettleUpModal(false)}
        />
      )}

      {/* Status Bar */}
      <StatusBar />

      {/* Global Navigation */}
      {!['itemization', 'confirmation', 'group-creation', 'add-members', 'receipt-upload'].includes(currentScreen) && (
        <GlobalNavigation 
          currentScreen={currentScreen}
          onNavigate={handleNavigate}
        />
      )}
    </div>
  );
}