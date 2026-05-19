'use client';

import React, { useState, useEffect } from 'react';
import {
  SlightlySmilingFace,
  Type,
  Contrast,
  Eye,
  Pause,
  Play,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface AccessibilityWidgetProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export default function AccessibilityWidget({ isOpen, onOpen, onClose }: AccessibilityWidgetProps) {
  const [settings, setSettings] = useState({
    fontSize: 100, // percentage
    highContrast: false,
    animationsDisabled: false,
  });

  useEffect(() => {
    if (settings.highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }

    if (settings.animationsDisabled) {
      document.documentElement.classList.add('no-animations');
    } else {
      document.documentElement.classList.remove('no-animations');
    }

    document.documentElement.style.fontSize = `${settings.fontSize}%`;
  }, [settings]);

  const toggleSetting = (key: keyof typeof settings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <Button
        onClick={onOpen}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-white shadow-2xl border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all group"
        aria-label="תפריט נגישות"
      >
        <SlightlySmilingFace className="w-7 h-7" />
      </Button>

      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md p-0 overflow-hidden rounded-3xl" dir="rtl">
          <DialogHeader className="p-6 border-b bg-neutral-50">
            <DialogTitle className="text-2xl font-bold text-neutral-900">הגדרות נגישות</DialogTitle>
          </DialogHeader>

          <div className="p-6 space-y-8">
            <div className="space-y-4">
              <h4 className="font-bold text-neutral-700 flex items-center gap-2">
                <Type className="w-5 h-5 text-primary" /> גודל גופן
              </h4>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  className="flex-1 py-6 rounded-xl"
                  onClick={() => toggleSetting('fontSize', Math.max(80, settings.fontSize - 10))}
                >
                  א-
                </Button>
                <span className="font-bold text-neutral-900">{settings.fontSize}%</span>
                <Button
                  variant="outline"
                  className="flex-1 py-6 rounded-xl"
                  onClick={() => toggleSetting('fontSize', Math.min(150, settings.fontSize + 10))}
                >
                  א+
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-neutral-700 flex items-center gap-2">
                <Contrast className="w-5 h-5 text-primary" /> תצוגה
              </h4>
              <div className="grid grid-cols-1 gap-3">
                <Button
                  variant={settings.highContrast ? 'default' : 'outline'}
                  className={`w-full justify-start gap-3 py-6 rounded-xl ${settings.highContrast ? 'bg-primary text-white' : ''}`}
                  onClick={() => toggleSetting('highContrast', !settings.highContrast)}
                >
                  <Contrast className="w-5 h-5" /> ניגודיות גבוהה
                  {settings.highContrast && <Check className="mr-auto w-5 h-5" />}
                </Button>
                <Button
                  variant={settings.animationsDisabled ? 'default' : 'outline'}
                  className={`w-full justify-start gap-3 py-6 rounded-xl ${settings.animationsDisabled ? 'bg-primary text-white' : ''}`}
                  onClick={() => toggleSetting('animationsDisabled', !settings.animationsDisabled)}
                >
                  <Pause className="w-5 h-5" /> עצירת אנימציות
                  {settings.animationsDisabled && <Check className="mr-auto w-5 h-5" />}
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-neutral-700 flex items-center gap-2">
                <Eye className="w-5 h-5 text-primary" /> עזרי קריאה
              </h4>
              <Button
                variant="outline"
                className="w-full justify-start gap-3 py-6 rounded-xl"
                onClick={() => alert('פונקציית הקראה (TTS) תופעל בהתאם להגדרות הדפדפן')}
              >
                <Play className="w-5 h-s-5" /> הקראת תוכן הדף
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
