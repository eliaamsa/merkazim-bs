'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';

export default function NewsletterBand() {
  return (
    <section className="py-12 bg-primary" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-right space-y-4">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-light text-primary rounded-full mb-2">
              <Mail className="w-6 h-6" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900">
              הישארו מעודכנים בכל מה שקורה בעיר
            </h2>
            <p className="text-neutral-600 max-w-md">
              הירשמו לניוזלטר שלנו וקבלו עדכונים על חוגים חדשים, אירועי תרבות ומבצעים ישירות למייל.
            </p>
          </div>

          <form className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <div className="relative w-full sm:w-80">
              <Input
                type="email"
                placeholder="כתובת אימייל"
                className="pr-4 pl-4 h-14 rounded-xl border-neutral-200 focus:ring-primary text-lg"
                required
              />
            </div>
            <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white font-bold px-8 h-14 rounded-xl text-lg transition-all">
              הרשמה לעדכונים
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
