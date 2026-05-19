import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react';

const footerSections = [
  {
    title: 'פעילויות',
    links: [
      { name: 'חוגים', href: '/chugim' },
      { name: 'אירועים', href: '/events' },
      { name: 'קונסרבטוריון', href: '/conservatory' },
    ],
  },
  {
    title: 'פרטים',
    links: [
      { name: 'צור קשר', href: '/contact' },
      { name: 'מיקום', href: '/contact#location' },
      { name: 'טלפונים', href: '/contact#phones' },
    ],
  },
  {
    title: 'מידע',
    links: [
      { name: 'אודות', href: '/about' },
      { name: 'נגישות', href: '/accessibility' },
      { name: 'תקנונים', href: '/forms' },
    ],
  },
  {
    title: 'קהילה',
    links: [
      { name: 'סוציאל', href: '#' },
      { name: 'דיוור', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 pt-12 pb-6" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                ב
              </div {
              <span className="font-bold text-xl text-white">
                מרכזים קהילתיים <span className="text-primary">בית שאן</span>
              </span>
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed">
              הבית לכל תושבי בית שאן. מקום אחד לכל הפעילויות, החוגים והאירועים בקהילה שלנו.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="p-2 bg-neutral-800 rounded-full hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 bg-neutral-800 rounded-full hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 bg-neutral-800 rounded-full hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 bg-neutral-800 rounded-full hover:text-primary transition-colors">
                <MessageCircle className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Nav Sections */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h4 className="text-white font-bold text-lg">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-neutral-800 pt-6 mt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} מרכזים קהילתיים בית שאן. כל הזכויות שמורות.</p>
          <div className="flex items-center gap-6">
            <Link href="/accessibility" className="hover:text-white transition-colors">הצהרת נגישות</Link>
            <Link href="/terms" className="hover:text-white transition-colors">תנאי שימוש</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
