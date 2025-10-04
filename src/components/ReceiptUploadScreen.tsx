import React, { useState, useRef } from 'react';
import { ArrowLeft, Upload, Camera } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

import exampleImage from 'figma:asset/c9f7916f440f36855eb43e8143a0cf7f43162daf.png';

interface ReceiptUploadScreenProps {
  onBack: () => void;
  onUploadComplete: () => void;
}

export function ReceiptUploadScreen({ onBack, onUploadComplete }: ReceiptUploadScreenProps) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGalleryUpload = () => {
    fileInputRef.current?.click();
  };

  const handleExampleUpload = () => {
    setUploadedImage(exampleImage);
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Simulate analysis time
    setTimeout(() => {
      onUploadComplete();
    }, 3000);
  };

  if (isAnalyzing) {
    return (
      <div className="max-w-md mx-auto min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center px-6">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold">Upload Receipt</h1>
          </div>
          <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6 animate-pulse">
            <span className="text-2xl">🧾</span>
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-3">
            Analyzing your receipt
          </h2>
          <p className="text-base text-muted-foreground mb-8">
            Chip is reading the items and prices for you
          </p>
          <div className="flex justify-center space-x-2">
            <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="px-6 pt-16 pb-8">
        <div className="flex items-center justify-between mb-6">
          <Button 
            onClick={onBack}
            variant="ghost" 
            size="icon" 
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="w-10" />
        </div>
        <div className="text-center">
          <h1 className="text-xl font-semibold text-foreground mb-2">
            Upload Receipt
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6">
        {!uploadedImage ? (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Add a receipt photo
              </h2>
              <p className="text-base text-muted-foreground">
                We'll automatically read the items for you
              </p>
            </div>

            {/* Upload Options */}
            <div className="space-y-4">
              <Card
                onClick={handleGalleryUpload}
                className="p-6 cursor-pointer bg-white/80 backdrop-blur border-border hover:bg-white/90 transition-all"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                    <Upload className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Choose from Gallery
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Select a photo from your device
                    </p>
                  </div>
                </div>
              </Card>

              <Card
                onClick={handleExampleUpload}
                className="p-6 cursor-pointer bg-accent/10 border-accent hover:bg-accent/20 transition-all"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                    <Camera className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Try Demo Receipt
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Use our example receipt to see how it works
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Preview */}
            <Card className="p-4 bg-white/80 backdrop-blur border-border">
              <img 
                src={uploadedImage} 
                alt="Receipt preview" 
                className="w-full h-auto rounded-lg"
              />
            </Card>

            {/* Actions */}
            <div className="space-y-3">
              <Button
                onClick={handleAnalyze}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12"
              >
                Analyze Receipt
              </Button>
              
              <Button
                onClick={() => setUploadedImage(null)}
                variant="outline"
                className="w-full border-border text-muted-foreground hover:text-foreground bg-white/60 backdrop-blur"
              >
                Choose Different Photo
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}