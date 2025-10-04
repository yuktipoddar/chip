import React from 'react';
import { X, Check, CreditCard, Wallet } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { motion } from 'motion/react';


interface SettleUpModalProps {
  amount: number;
  onConfirm: () => void;
  onClose: () => void;
}

export function SettleUpModal({ amount, onConfirm, onClose }: SettleUpModalProps) {
  const [showCelebration, setShowCelebration] = React.useState(false);

  const handleConfirm = () => {
    setShowCelebration(true);
    setTimeout(() => {
      onConfirm();
    }, 2000);
  };

  if (showCelebration) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
        
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-full max-w-md mx-4"
        >
          <Card className="p-8 bg-card border-border text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 10 }}
              className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Check className="w-10 h-10 text-accent-foreground" />
            </motion.div>
            
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              Payment Sent!
            </h2>
            <p className="text-muted-foreground text-base">
              You're all settled up
            </p>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md mx-4 mb-4 sm:mb-0">
        <Card className="p-8 bg-card border-border">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-semibold">Settle Up</h2>
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Content */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Wallet className="w-8 h-8 text-accent" />
            </div>
            
            <h3 className="font-semibold text-foreground mb-2 text-lg">
              Send ${Math.abs(amount).toFixed(2)}
            </h3>
            <p className="text-base text-muted-foreground mb-6">
              Pay with Chip Wallet for instant settlement
            </p>

            {/* Payment Method */}
            <Card className="p-4 bg-white/60 backdrop-blur border-border mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-accent" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-foreground text-base">
                    Chase Sapphire
                  </p>
                  <p className="text-sm text-muted-foreground">
                    •••• 4242
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Actions */}
          <div className="space-y-4">
            <Button
              onClick={handleConfirm}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-base"
            >
              Send Payment
            </Button>
            <Button
              onClick={onClose}
              variant="ghost"
              className="w-full text-muted-foreground hover:text-foreground text-base"
            >
              Cancel
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}