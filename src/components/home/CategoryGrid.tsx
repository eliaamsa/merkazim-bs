'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LucideIcon, BookOpen, Music, Palette, Heart, Users, Trophy, Theater } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
  href: string;
  color: string;
  count: number;
}

const categories: Category[] = [
  { id: 'library', name: 'ספריה עירונית', icon: BookOpen, href: '/library', color: 'bg-blue-100 text-blue-600', count: 12 },
  { id: 'courses', name: 'חוגים והעשרה', icon: Trophy, href: '/chugim', color: 'bg-orange-100 text-orange-600', count: 45 },
  { id: 'neighborhood', name: 'יחד בשכונה', icon: Users, href: '/community', color: 'bg-green-100 text-green-600', count: 8 },
  { id: 'culture', name: 'תרבות', icon: Theater, href: '/culture', color: 'bg-purple-100 text-purple-600', count: 15 },
  { id: 'museum', name: 'מוזיאון', icon: Palette, href: '/museum', color: 'bg-yellow-100 text-yellow-600', count: 5 },
  { id: 'conservatory', name: 'קונסרבטוריון', icon: Music, href: '/conservatory', color: 'bg-red-100 text-red-600', count: 22 },
  { id: 'special-needs', name: 'אוכלוסיות מיוחדות', icon: Heart, href: '/special-needs', color: 'bg-pink-100 text-pink-600', count: 10 },
];

export default function CategoryGrid() {
  return (
    <section className="py-16 bg-neutral-50" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
            גלו את תחומי הפעילות שלנו
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            מגוון רחב של חוגים, סדנאות ופעילויות לכל הגילאים, מכל השכונות בעיר.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-white rounded-3xl p-6 shadow-sm border border-neutral-100 hover:shadow-xl transition-all cursor-pointer"
            >
              <Link href={cat.href} className="block h-full">
                <div className={`w-14 h-14 ${cat.color} rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:rotate-3`}>
                  <cat.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-2 group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <div className="flex items-center gap-2 text-sm text-neutral-500">
                  <span className="font-medium">{cat.count} פעילויות</span>
                  <span className="w-1 h-1 bg-neutral-300 rounded-full" />
                  <span className="text-primary group-hover:translate-x-[-4px] transition-transform">לפרטים &larr;</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
