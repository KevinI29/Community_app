// src/components/setup/ProfilePictureSetup.tsx

import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Camera, Upload, ArrowRight, ArrowLeft, User } from 'lucide-react';

interface ProfilePictureSetupProps {
  onNext: (profilePicture?: string) => void;
  onBack: () => void;
  initialPicture?: string;
}

export function ProfilePictureSetup({ onNext, onBack, initialPicture }: ProfilePictureSetupProps) {
  const [preview, setPreview] = useState<string | null>(initialPicture || null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleContinue = () => {
    onNext(preview || undefined);
  };

  const handleSkip = () => {
    onNext(undefined);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center justify-center px-4 py-8">
      {/* Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md mb-8"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Step 4 of 5</span>
          <span className="text-sm text-gray-600">80%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '75%' }}
            animate={{ width: '80%' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-full bg-primary"
          />
        </div>
      </motion.div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="border-0 shadow-2xl">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl">Add a profile picture</CardTitle>
            <CardDescription className="text-base">
              Help others recognize you (optional)
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Profile Picture Preview */}
            <div className="flex justify-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                className="relative"
              >
                <div className={`
                  w-32 h-32 rounded-full overflow-hidden
                  ${preview ? 'border-4 border-primary' : 'border-4 border-dashed border-gray-300'}
                  bg-gray-100 flex items-center justify-center
                `}>
                  {preview ? (
                    <img
                      src={preview}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-16 h-16 text-gray-400" />
                  )}
                </div>

                {preview && (
                  <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    onClick={handleRemove}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-2 shadow-lg hover:bg-red-600"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </motion.button>
                )}
              </motion.div>
            </div>

            {/* Upload Area */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`
                border-2 border-dashed rounded-xl p-6 text-center transition-all
                ${isDragging ? 'border-primary bg-primary/5' : 'border-gray-300 bg-gray-50'}
              `}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInputChange}
                className="hidden"
              />

              <div className="space-y-3">
                <div className="flex justify-center gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    className="gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    Upload Photo
                  </Button>

                  {/* Camera option (mobile) */}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = 'image/*';
                      input.capture = 'camera';
                      input.onchange = (e: any) => {
                        const file = e.target.files[0];
                        if (file) handleFileSelect(file);
                      };
                      input.click();
                    }}
                    className="gap-2"
                  >
                    <Camera className="w-4 h-4" />
                    Camera
                  </Button>
                </div>

                <p className="text-xs text-gray-500">
                  or drag and drop an image here
                </p>
                <p className="text-xs text-gray-400">
                  PNG, JPG up to 5MB
                </p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1 h-12 text-base"
                onClick={onBack}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                type="button"
                className="flex-1 h-12 text-base"
                onClick={handleContinue}
              >
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Skip Option */}
            <div className="text-center">
              <button
                onClick={handleSkip}
                className="text-sm text-gray-600 hover:text-gray-900 underline"
              >
                Skip for now
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}