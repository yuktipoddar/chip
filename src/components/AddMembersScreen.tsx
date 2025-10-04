import React, { useState } from 'react';
import { ArrowLeft, Search, Check, Share } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';

interface Friend {
  id: string;
  name: string;
  avatar: string;
  username: string;
}

interface AddMembersScreenProps {
  groupName: string;
  onAddMembers: (memberIds: string[]) => void;
  onBack: () => void;
}

export function AddMembersScreen({ groupName, onAddMembers, onBack }: AddMembersScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFriends, setSelectedFriends] = useState<string[]>([]);
  const [showInviteLink, setShowInviteLink] = useState(false);

  // Mock friends data  
  const allFriends: Friend[] = [
    { id: 'sarah', name: 'Sarah', avatar: '👩‍🎨', username: 'sarahc' },
    { id: 'ben', name: 'Ben', avatar: '👨‍🎓', username: 'benm' },
    { id: 'chloe', name: 'Chloe', avatar: '👩‍🦰', username: 'chloek' },
    { id: 'emma', name: 'Emma Wilson', avatar: '👩‍💼', username: 'emmaw' },
    { id: 'jake', name: 'Jake Thompson', avatar: '👨‍🔬', username: 'jaket' },
    { id: 'lily', name: 'Lily Kim', avatar: '👩‍🎤', username: 'lilyk' },
  ];

  const filteredFriends = allFriends.filter(friend =>
    friend.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    friend.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFriend = (friendId: string) => {
    setSelectedFriends(prev =>
      prev.includes(friendId)
        ? prev.filter(id => id !== friendId)
        : [...prev, friendId]
    );
  };

  const handleAddMembers = () => {
    onAddMembers(selectedFriends);
  };

  const shareLink = `https://chip.app/join/abc123xyz`;

  const handleCopyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
    } catch (err) {
      console.error('Failed to copy link');
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="px-6 pt-16 pb-6">
        <div className="flex items-center justify-between mb-6">
          <Button 
            onClick={onBack}
            variant="ghost" 
            size="icon" 
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-semibold text-foreground">
            Add Members
          </h1>
          <div className="w-10" />
        </div>
        
        <div className="text-center mb-6">
          <p className="text-base text-muted-foreground">
            Add friends to <span className="font-medium text-foreground">{groupName}</span>
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search friends"
            className="pl-10 bg-white/80 backdrop-blur border-border"
          />
        </div>
      </div>

      {/* Friends List */}
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Your Friends on Chip
          </h2>
          <span className="text-sm text-muted-foreground">
            {filteredFriends.length}
          </span>
        </div>

        <div className="space-y-2 mb-8">
          {filteredFriends.map((friend) => {
            const isSelected = selectedFriends.includes(friend.id);
            
            return (
              <Card
                key={friend.id}
                onClick={() => toggleFriend(friend.id)}
                className={`p-4 cursor-pointer transition-all border ${
                  isSelected 
                    ? 'bg-accent/10 border-accent shadow-sm' 
                    : 'bg-white/80 backdrop-blur border-border hover:bg-white/90'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                      <span className="text-lg">{friend.avatar}</span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-base">
                        {friend.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        @{friend.username}
                      </p>
                    </div>
                  </div>
                  
                  {isSelected && (
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                      <Check className="w-4 h-4 text-accent-foreground" />
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Invite via Link */}
        {!showInviteLink ? (
          <Card
            onClick={() => setShowInviteLink(true)}
            className="p-4 cursor-pointer bg-white/60 backdrop-blur border-dashed border-2 border-muted-foreground/30 hover:border-accent/50 hover:bg-white/80 transition-all"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center">
                <Share className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground text-base">
                  Invite friends via link
                </p>
                <p className="text-sm text-muted-foreground">
                  For people not yet on Chip
                </p>
              </div>
            </div>
          </Card>
        ) : (
          <Card className="p-4 bg-white/80 backdrop-blur border-border">
            <div className="mb-3">
              <p className="text-sm font-medium text-foreground mb-2">
                Share invitation link
              </p>
              <div className="flex items-center space-x-2 p-3 bg-muted rounded-lg">
                <p className="text-sm text-foreground flex-1 truncate">
                  {shareLink}
                </p>
                <Button
                  onClick={handleCopyInviteLink}
                  variant="ghost"
                  size="sm"
                  className="text-accent hover:text-accent/80 shrink-0"
                >
                  Copy
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Add Button */}
      {selectedFriends.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white/95 to-transparent">
          <div className="max-w-md mx-auto">
            <Button
              onClick={handleAddMembers}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12"
            >
              Add {selectedFriends.length} {selectedFriends.length === 1 ? 'Friend' : 'Friends'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}