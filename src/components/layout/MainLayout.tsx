'use client';

import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import MobileMenu from './MobileMenu';
import StickyWhatsApp from './StickyWhatsApp';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <Header onMenuClick={() => setIsMenuOpen(true)} />

      <main className="flex-1">
        {children}
      </main>

      <Footer />

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <StickyWhatsApp />
    </div>
  );
}
