import React from 'react';
import { X, Camera, Keyboard } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';


interface AddExpenseModalProps {
  onScanReceipt: () => void;
  onAddManually: () => void;
  onClose: () => void;
}

export function AddExpenseModal({ onScanReceipt, onAddManually, onClose }: AddExpenseModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md mx-4 mb-4 sm:mb-0">
        <Card className="p-8 bg-white/95 backdrop-blur border-border shadow-xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-semibold">Add Expense</h2>
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-2">
              Add Expense
            </h2>
            <p className="text-base text-muted-foreground">
              How would you like to add your expense?
            </p>
          </div>

          {/* Options */}
          <div className="space-y-4 mb-8">
            {/* Scan Receipt */}
            <Card
              onClick={onScanReceipt}
              className="p-6 cursor-pointer bg-accent/10 border-accent hover:bg-accent/20 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                  <Camera className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1 text-base">
                    Scan Receipt
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Automatically split items from your receipt
                  </p>
                </div>
              </div>
            </Card>

            {/* Add Manually */}
            <Card
              onClick={onAddManually}
              className="p-6 cursor-pointer bg-white/60 backdrop-blur border-border hover:bg-white/80 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <Keyboard className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1 text-base">
                    Add Manually
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Enter expense details yourself
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Cancel */}
          <Button
            onClick={onClose}
            variant="ghost"
            className="w-full text-muted-foreground hover:text-foreground text-base"
          >
            Cancel
          </Button>
        </Card>
      </div>
    </div>
  );
}