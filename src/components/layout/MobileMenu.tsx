'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { name: 'דף הבית', href: '/' },
  { name: 'אודות', href: '/about' },
  { name: 'מעונות יום', href: '/nurseries' },
  { name: 'אנובאנו', href: '/anobano' },
  { name: 'אירועים', href: '/events' },
  { name: 'הסדרי נגישות', href: '/accessibility' },
  { name: 'טפסים ותקנונים', href: '/forms' },
];

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-sm bg-white z-[70] shadow-2xl p-6 flex flex-col"
            dir="rtl"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  ב
                </div>
                <span className="font-bold text-lg text-neutral-900">
                  מרכזים קהילתיים <span className="text-primary">בית שאן</span>
                </span>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose} className="text-neutral-500">
                <X className="w-6 h-6" />
              </Button>
            </div>

            <nav className="flex-1 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className="block p-4 rounded-xl text-right text-neutral-700 font-medium hover:bg-primary-light hover:text-primary transition-all active:scale-95"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-neutral-100 space-y-4">
              <Link href="/login" className="block w-full p-4 rounded-xl bg-neutral-100 text-center font-bold text-neutral-700 hover:bg-neutral-200 transition-colors">
                כניסה לאזור אישי
              </Link>
              <Button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-6 rounded-xl">
                הצטרפו אלינו
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
