'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, User, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const navLinks = [
  { name: 'דף הבית', href: '/' },
  { name: 'אודות', href: '/about' },
  { name: 'מעונות יום', href: '/nurseries' },
  { name: 'אנובאנו', href: '/anobano' },
  { name: 'אירועים', href: '/events' },
  { name: 'הסדרי נגישות', href: '/accessibility' },
  { name: 'טפסים ותקנונים', href: '/forms' },
];

interface HeaderProps {
  onMenuClick?: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        isScrolled ? 'bg-white/90 backdrop-blur-md py-2 shadow-sm' : 'bg-white py-4'
      } border-neutral-200`}
      dir="rtl"
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Right Side: Logo and Navigation */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">
              ב
            </div>
            <span className="font-bold text-xl text-neutral-900 hidden md:block">
              מרכזים קהילתיים <span className="text-primary">בית שאן</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Left Side: Search, User, and Mobile Menu */}
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              placeholder="חיפוש..."
              className="pr-10 w-48 lg:w-64 bg-neutral-50 border-neutral-200 focus:ring-primary"
            />
          </div>

          <div className="flex items-center gap-2">
            <Link href="/login" className="p-2 text-neutral-600 hover:text-primary transition-colors" aria-label="כניסה לאזור אישי">
              <User className="w-5 h-5" />
            </Link>

            <Button variant="outline" className="hidden sm:flex ml-2 border-primary text-primary hover:bg-primary hover:text-white transition-all">
              הצטרפו אלינו
            </Button>

            <Button
              variant="ghost"
              className="lg:hidden p-2"
              onClick={onMenuClick}
              aria-label="תפריט"
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
